import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip } from 'recharts';
import { Member, SkillLevel } from '../types';

interface StatChartProps {
  members: Member[];
  type: 'hard' | 'soft';
}

export const StatChart: React.FC<StatChartProps> = ({ members, type }) => {
  if (members.length === 0) return <div className="text-cyber-dim text-center mt-10">NO DATA SELECTED</div>;

  const data = type === 'hard' 
    ? [
        { subject: 'Coding', fullMark: 4 },
        { subject: 'Robotics', fullMark: 4 },
        { subject: 'Creative', fullMark: 4 },
        { subject: 'Analysis', fullMark: 4 },
        { subject: 'Specialized', fullMark: 4 },
      ]
    : [
        { subject: 'Decision', fullMark: 4 },
        { subject: 'Collab', fullMark: 4 },
        { subject: 'Comm', fullMark: 4 },
        { subject: 'Confidence', fullMark: 4 },
        { subject: 'Reliability', fullMark: 4 },
        { subject: 'Passion', fullMark: 4 },
      ];

  // Merge member data into the chart data structure
  const chartData = data.map(dim => {
    const point: any = { subject: dim.subject, fullMark: dim.fullMark };
    members.forEach(m => {
      if (type === 'hard') {
        const mapping: Record<string, SkillLevel> = {
          'Coding': m.hardSkills.coding,
          'Robotics': m.hardSkills.robotics,
          'Creative': m.hardSkills.creative,
          'Analysis': m.hardSkills.dataAnalysis,
          'Specialized': m.hardSkills.specialized,
        };
        point[m.id] = mapping[dim.subject];
      } else {
         const mapping: Record<string, number> = {
          'Decision': m.softSkills.decisionMaking,
          'Collab': m.softSkills.collaboration,
          'Comm': m.softSkills.communication,
          'Confidence': m.softSkills.confidence,
          'Reliability': m.softSkills.reliability,
          'Passion': m.softSkills.learningPassion,
        };
        point[m.id] = mapping[dim.subject];
      }
    });
    return point;
  });

  const colors = ['#00f0ff', '#0aff60', '#fcee0a', '#ff2a2a', '#ae00ff'];

  return (
    <div className="w-full h-[300px] md:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
          <PolarGrid stroke="#1a232e" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Orbitron' }} />
          <PolarRadiusAxis angle={30} domain={[0, 4]} tick={false} axisLine={false} />
          {members.map((member, index) => (
            <Radar
              key={member.id}
              name={member.name}
              dataKey={member.id}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              fillOpacity={0.3}
            />
          ))}
          <Legend wrapperStyle={{ color: '#fff', fontFamily: 'Rajdhani' }} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0a0f14', border: '1px solid #00f0ff', color: '#fff' }}
            itemStyle={{ color: '#00f0ff' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};