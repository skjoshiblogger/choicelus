
'use client'

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { BarChart, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Bar, Area, Cell } from 'recharts';

const winLossData = [
  { value: 10 }, { value: -5 }, { value: 15 }, { value: 8 }, { value: -3 }, { value: 12 }, { value: -6 }, { value: 18 },
  { value: 10 }, { value: 5 }, { value: -15 }, { value: -8 }, { value: 3 }, { value: -12 }, { value: 6 }, { value: -18 },
];

const purchaseFunnelData = [
  { name: 'Buy Now', value: 85, percentage: '34%' },
  { name: 'Company Info', value: 23, percentage: '100%' },
  { name: 'Billing Info', value: 23, percentage: '87%' },
  { name: 'Confirm', value: 15, percentage: '100%' },
  { name: 'Complete', value: 15, percentage: '' },
];

const hourlyViewsData = Array.from({ length: 120 }, (_, i) => ({
  name: `Jul ${19 + Math.floor(i / 24)}`,
  uv: 200 + Math.random() * 600 + (Math.sin(i / 20) * 150),
}));

const signUpFunnelData = [
  { name: 'Started Registration', value: 406, percentage: '85%' },
  { name: 'Added Info', value: 215, percentage: '80%' },
  { name: 'Completed Registration', value: 122, percentage: '' },
];

const uxProjectsData = {
  Backlog: ['Dashboard Teleportation Feature', 'PIP-boy Integration', 'iOS 16 App', 'Time Travel'],
  'In Progress': ['Lottery Predictor', '4K Guage Set', 'Netflix Connector', 'Guitar Flame Thrower'],
  Delivered: ['AR UI', 'Biometric Monitoring', 'Robotic Lawnmower'],
  'UX QA': ['Klipfolio Neuro', 'Danger button', 'Mach 3 speed', 'Avatar sync'],
  Finished: ['Remote controller', 'Notebook connector', 'icoffee connector'],
};


export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">UX Operations</h1>
        <div className="text-lg font-semibold">Klipfolio</div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Customers Won Yesterday" mainStat="5.6%" subStat="74.6% of plan" data={winLossData} />
        <StatCard title="Customers Lost Yesterday" mainStat=".05%" subStat="125% of plan" data={winLossData} accentColor="hsl(var(--destructive))" />
        <StatCard title="Users Active Two Days in a Row" mainStat="62.4%" subStat="118% of plan" data={winLossData} />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Purchase Funnel (Today)</CardTitle>
            <CardDescription className="text-3xl font-bold pt-2">22.94%</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={purchaseFunnelData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-around text-xs text-muted-foreground mt-2">
              {purchaseFunnelData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1">
                  <span>{d.name}</span>
                  <span className="font-bold text-foreground">{d.percentage}</span>
                  {i < purchaseFunnelData.length - 2 && <span>&rarr;</span>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Hourly Dashboard Views (Past 5 Days)</CardTitle>
          </CardHeader>
          <CardContent className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyViewsData} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} interval={23} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ fontSize: '12px', borderRadius: '0.5rem' }} />
                <Area type="monotone" dataKey="uv" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorUv)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Sign Up Funnel (Today)</CardTitle>
            <CardDescription className="text-3xl font-bold pt-2">60.16%</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[150px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={signUpFunnelData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
             <div className="flex justify-around text-xs text-muted-foreground mt-2">
              {signUpFunnelData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1">
                  <span>{d.name}</span>
                  <span className="font-bold text-foreground">{d.percentage}</span>
                   {i < signUpFunnelData.length - 2 && <span>&rarr;</span>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>UX Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(uxProjectsData).map(([status, tasks]) => (
              <div key={status}>
                <h3 className="font-semibold text-sm mb-2">{status}</h3>
                <div className="flex flex-col gap-2">
                  {tasks.map((task) => (
                    <div key={task} className="text-sm p-2 bg-muted/50 rounded-md">{task}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


function StatCard({ title, mainStat, subStat, data, accentColor }: { title: string, mainStat: string, subStat: string, data: {value: number}[], accentColor?: string }) {
  return (
    <Card>
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl font-bold">{mainStat}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[40px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} barCategoryGap={1}>
                    {data.map((entry, index) => (
                        <Bar key={`cell-${index}`} dataKey="value" fill={entry.value > 0 ? '#cccccc' : (accentColor || 'hsl(var(--primary))')} />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        </div>
        <p className="text-sm text-muted-foreground text-right" style={{ color: accentColor }}>{subStat}</p>
      </CardContent>
    </Card>
  )
}
