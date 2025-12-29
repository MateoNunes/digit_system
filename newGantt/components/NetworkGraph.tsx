import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { ProjectTask } from '../types';

interface NetworkGraphProps {
  tasks: ProjectTask[];
  onTaskSelect: (taskId: string) => void;
  selectedTaskId: string | null;
}

export const NetworkGraph: React.FC<NetworkGraphProps> = ({ tasks, onTaskSelect, selectedTaskId }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tasks.length || !svgRef.current || !wrapperRef.current) return;

    const width = wrapperRef.current.clientWidth;
    const height = wrapperRef.current.clientHeight;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous

    // Prepare Links
    const links: { source: string; target: string; isCritical: boolean }[] = [];
    tasks.forEach(task => {
      task.predecessors.forEach(predId => {
        // If both task and predecessor are critical, the link is likely critical
        const pred = tasks.find(t => t.id === predId);
        const isLinkCritical = (task.isCritical && pred?.isCritical);
        links.push({ source: predId, target: task.id, isCritical: !!isLinkCritical });
      });
    });

    // Nodes
    const nodes = tasks.map(t => ({ ...t }));

    // Simulation for layout
    const simulation = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-400))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("x", d3.forceX((d: any) => {
        // Guide layout by time (Left to Right)
        return ((d.earlyStart || 0) * 15); 
      }).strength(0.5))
      .force("y", d3.forceY(height/2).strength(0.05));

    // Zoom behavior
    const g = svg.append("g");
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });
    svg.call(zoom);

    // Arrow marker
    svg.append("defs").selectAll("marker")
      .data(["end", "end-critical"])
      .enter().append("marker")
      .attr("id", String)
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 25)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      // Light Mode: Critical is Red, Normal is Slate-300 (#cbd5e1)
      .attr("fill", d => d === "end-critical" ? "#ef4444" : "#cbd5e1");

    // Draw Links
    const link = g.append("g")
      .selectAll("line")
      .data(links)
      .enter().append("line")
      .attr("stroke-width", d => d.isCritical ? 3 : 1.5)
      // Light Mode: Critical is Red, Normal is Slate-300 (#cbd5e1)
      .attr("stroke", d => d.isCritical ? "#ef4444" : "#cbd5e1") 
      .attr("marker-end", d => d.isCritical ? "url(#end-critical)" : "url(#end)");

    // Draw Nodes
    const node = g.append("g")
      .selectAll("g")
      .data(nodes)
      .enter().append("g")
      .attr("cursor", "pointer")
      .on("click", (event, d) => {
        event.stopPropagation();
        onTaskSelect(d.id);
      })
      .call(d3.drag<any, any>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended)
      );

    // Node Circles
    node.append("circle")
      .attr("r", 18)
      .attr("fill", d => {
        if (d.type === 'design') return '#3b82f6'; // Blue
        if (d.type === 'procurement') return '#eab308'; // Yellow
        if (d.type === 'construction') return '#10b981'; // Green
        return '#a855f7'; // Purple (Milestone)
      })
      // Light Mode: Selected stroke is Dark Slate (#0f172a) for visibility on white bg
      .attr("stroke", d => d.id === selectedTaskId ? "#0f172a" : (d.isCritical ? "#ef4444" : "white"))
      .attr("stroke-width", d => d.isCritical || d.id === selectedTaskId ? 3 : 2);

    // Node Labels (ID)
    node.append("text")
      .text(d => d.id)
      .attr("x", 0)
      .attr("y", 4)
      .attr("text-anchor", "middle")
      .attr("fill", "white")
      .attr("font-size", "10px")
      .attr("font-weight", "bold")
      .style("pointer-events", "none");
    
    // Node Name Labels (Below)
    node.append("text")
      .text(d => d.name)
      .attr("x", 0)
      .attr("y", 32)
      .attr("text-anchor", "middle")
      // Light Mode: Text color Slate-600 (#475569)
      .attr("fill", "#475569")
      .attr("font-size", "10px")
      .attr("font-weight", "500")
      .style("pointer-events", "none")
      .call(wrap, 100); // Custom wrap function

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: any) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    // Text wrapping helper
    function wrap(text: any, width: number) {
        text.each(function(this: SVGTextElement) {
            const text = d3.select(this);
            const words = text.text().split(/\s+/).reverse();
            let word;
            let line: string[] = [];
            let lineNumber = 0;
            const lineHeight = 1.1; // ems
            const y = text.attr("y");
            const dy = parseFloat(text.attr("dy") || "0");
            let tspan = text.text(null).append("tspan").attr("x", 0).attr("y", y).attr("dy", dy + "em");
            while (word = words.pop()) {
                line.push(word);
                tspan.text(line.join(" "));
                if ((tspan.node()?.getComputedTextLength() || 0) > width) {
                    line.pop();
                    tspan.text(line.join(" "));
                    line = [word];
                    tspan = text.append("tspan").attr("x", 0).attr("y", y).attr("dy", ++lineNumber * lineHeight + dy + "em").text(word);
                }
            }
        });
    }

  }, [tasks, selectedTaskId]); // Re-render when tasks change

  return (
    <div ref={wrapperRef} className="w-full h-full rounded-xl overflow-hidden bg-white border border-slate-200 relative">
       {/* Background grid pattern for technical look */}
       <div className="absolute inset-0 opacity-[0.03]" 
            style={{backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px'}}>
       </div>

       <div className="absolute top-4 left-4 z-10 flex gap-2 text-xs bg-white/90 backdrop-blur px-3 py-2 rounded-full border border-slate-200 shadow-sm">
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500"></span><span className="text-slate-600">设计</span></div>
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-500"></span><span className="text-slate-600">采购</span></div>
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500"></span><span className="text-slate-600">施工</span></div>
          <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500"></span><span className="text-slate-600">关键路径</span></div>
       </div>
      <svg ref={svgRef} className="w-full h-full relative z-0" />
    </div>
  );
};