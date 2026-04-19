'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  ReactFlow,
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Panel,
  MiniMap,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import Link from 'next/link';
import { createClient } from '@/lib/db/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Loader2,
  ZoomIn,
  ZoomOut,
  Maximize,
  Share2,
  Filter,
  X
} from 'lucide-react';
import { Skill, SkillRelationship, Tag } from '@/types';
import { useTheme } from 'next-themes';

type SkillWithTags = Skill & {
  tags: { tag: Tag }[];
};

type SkillNode = Node<{
  label: React.ReactNode;
  skill: SkillWithTags;
}>;

const nodeColors: Record<string, string> = {
  beginner: '#22c55e',
  intermediate: '#eab308',
  advanced: '#ef4444',
  default: '#3b82f6',
};

export default function MindMapPage() {
  const { resolvedTheme } = useTheme();
  const [supabase, setSupabase] = useState<ReturnType<typeof createClient> | null>(null);
  
  const [nodes, setNodes, onNodesChange] = useNodesState<SkillNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [fitView, setFitView] = useState(false);

  useEffect(() => {
    setSupabase(createClient());
  }, []);

  useEffect(() => {
    if (supabase) {
      fetchData();
    }
  }, [selectedTag, supabase]);

  async function fetchData() {
    if (!supabase) return;
    setLoading(true);
    try {
      // Fetch tags for filtering
      const { data: tagsData } = await supabase
        .from('tags')
        .select('*')
        .order('usage_count', { ascending: false })
        .limit(20);
      setAllTags(tagsData || []);

      // Fetch skills
      let skillsQuery = supabase
        .from('skills')
        .select(`
          *,
          tags:skill_tags(tag:tags(*))
        `)
        .eq('status', 'published');

      if (selectedTag) {
        skillsQuery = skillsQuery.eq('tags.tag.name', selectedTag);
      }

      const { data: skillsData, error: skillsError } = await skillsQuery.limit(100);

      if (skillsError) throw skillsError;

      // Fetch relationships
      const { data: relationshipsData, error: relationshipsError } = await supabase
        .from('skill_relationships')
        .select('*');

      if (relationshipsError) throw relationshipsError;

      // Build graph data
      buildGraph(skillsData || [], relationshipsData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }

  function buildGraph(skills: SkillWithTags[], relationships: SkillRelationship[]) {
    if (skills.length === 0) {
      setNodes([]);
      setEdges([]);
      return;
    }

    // Create nodes
    const newNodes: SkillNode[] = skills.map((skill, index) => {
      // Calculate position in a circle layout
      const angle = (index / skills.length) * 2 * Math.PI;
      const radius = Math.max(300, skills.length * 30);
      const x = Math.cos(angle) * radius + 400;
      const y = Math.sin(angle) * radius + 300;

      const tagNames = skill.tags?.map(t => t.tag.name) || [];
      const isHighlighted = selectedTag && tagNames.includes(selectedTag);

      return {
        id: skill.id,
        position: { x, y },
        data: { 
          label: (
            <Link href={`/skills/${skill.slug}`} className="block p-2">
              <div className="font-medium text-sm">{skill.name}</div>
              <div className="text-xs opacity-70">
                {skill.complexity} • {skill.downloads_count} installs
              </div>
              {tagNames.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {tagNames.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-primary/20 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ),
          skill,
        },
        style: {
          background: resolvedTheme === 'dark' ? '#1e293b' : '#ffffff',
          color: resolvedTheme === 'dark' ? '#f8fafc' : '#0f172a',
          border: `2px solid ${nodeColors[skill.complexity] || nodeColors.default}`,
          borderRadius: '12px',
          padding: '4px',
          minWidth: '180px',
          opacity: selectedTag && !isHighlighted ? 0.3 : 1,
          transition: 'all 0.3s ease',
        },
      };
    });

    // Create edges from relationships and tag similarity
    const newEdges: Edge[] = [];
    const edgeSet = new Set<string>();

    // Add relationship edges
    relationships.forEach((rel) => {
      const edgeId = `${rel.source_skill_id}-${rel.target_skill_id}`;
      const reverseEdgeId = `${rel.target_skill_id}-${rel.source_skill_id}`;
      
      if (!edgeSet.has(edgeId) && !edgeSet.has(reverseEdgeId)) {
        edgeSet.add(edgeId);
        newEdges.push({
          id: edgeId,
          source: rel.source_skill_id,
          target: rel.target_skill_id,
          label: rel.relationship_type,
          style: {
            stroke: rel.strength > 0.7 ? '#3b82f6' : '#94a3b8',
            strokeWidth: rel.strength > 0.7 ? 3 : 1,
            opacity: 0.6,
          },
        });
      }
    });

    // Add edges based on shared tags
    for (let i = 0; i < skills.length; i++) {
      for (let j = i + 1; j < skills.length; j++) {
        const skill1 = skills[i];
        const skill2 = skills[j];
        
        const tags1 = skill1.tags?.map(t => t.tag.name) || [];
        const tags2 = skill2.tags?.map(t => t.tag.name) || [];
        
        const sharedTags = tags1.filter(tag => tags2.includes(tag));
        
        if (sharedTags.length > 0) {
          const edgeId = `${skill1.id}-${skill2.id}`;
          const reverseEdgeId = `${skill2.id}-${skill1.id}`;
          
          if (!edgeSet.has(edgeId) && !edgeSet.has(reverseEdgeId)) {
            edgeSet.add(edgeId);
            newEdges.push({
              id: edgeId,
              source: skill1.id,
              target: skill2.id,
              label: `${sharedTags.length} shared`,
              style: {
                stroke: sharedTags.length > 2 ? '#8b5cf6' : '#cbd5e1',
                strokeWidth: sharedTags.length > 2 ? 2 : 1,
                opacity: 0.4,
                strokeDasharray: '5,5',
              },
            });
          }
        }
      }
    }

    setNodes(newNodes);
    setEdges(newEdges);
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery) {
      // Reset all nodes to visible
      setNodes(prev => prev.map(node => ({
        ...node,
        style: { ...node.style, opacity: 1 },
      })));
      return;
    }

    // Filter nodes based on search
    setNodes(prev => prev.map(node => {
      const skill = node.data.skill as Skill;
      const matches = 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.tags?.some(t => t.tag.name.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return {
        ...node,
        style: { 
          ...node.style, 
          opacity: matches ? 1 : 0.2,
        },
      };
    }));
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="border-b bg-card p-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold">Skill Mind Map</h1>
            <p className="text-muted-foreground text-sm">
              Visualize skill relationships and discover connections
            </p>
          </div>

          <div className="flex-1" />

          {/* Search */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search skills..."
                className="pl-10 w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" size="sm">
              Search
            </Button>
          </form>

          {/* Tag Filter */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            {selectedTag ? (
              <Badge 
                variant="secondary"
                className="cursor-pointer gap-1"
                onClick={() => setSelectedTag(null)}
              >
                {selectedTag}
                <X className="h-3 w-3" />
              </Badge>
            ) : (
              <div className="flex gap-1">
                {allTags.slice(0, 5).map(tag => (
                  <Badge
                    key={tag.id}
                    variant="outline"
                    className="cursor-pointer hover:bg-secondary"
                    onClick={() => setSelectedTag(tag.name)}
                  >
                    {tag.name}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
          <span className="text-muted-foreground">Complexity:</span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: nodeColors.beginner }} />
            Beginner
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: nodeColors.intermediate }} />
            Intermediate
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: nodeColors.advanced }} />
            Advanced
          </span>
        </div>
      </div>

      {/* Graph */}
      <div className="flex-1">
        {nodes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Share2 className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No skills yet</h3>
            <p className="text-muted-foreground max-w-md">
              Skills will appear here once they&apos;re created. Start by creating your first skill!
            </p>
            <Link href="/skills/create" className="mt-4">
              <Button>Create Your First Skill</Button>
            </Link>
          </div>
        ) : (
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView={fitView}
            attributionPosition="bottom-right"
          >
            <Controls />
            <MiniMap 
              nodeStrokeColor={(n) => nodeColors[(n.data as SkillNode['data'])?.skill?.complexity] || nodeColors.default}
              nodeColor={(n) => nodeColors[(n.data as SkillNode['data'])?.skill?.complexity] || nodeColors.default}
            />
            <Background gap={16} size={1} />
            
            <Panel position="top-right" className="m-4">
              <div className="flex flex-col gap-2">
                <Button 
                  variant="secondary" 
                  size="icon"
                  onClick={() => setFitView(true)}
                >
                  <Maximize className="h-4 w-4" />
                </Button>
              </div>
            </Panel>
          </ReactFlow>
        )}
      </div>
    </div>
  );
}
