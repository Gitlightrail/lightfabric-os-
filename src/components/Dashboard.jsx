import React from 'react';
import Card from './Card';
import Button from './Button';
import { Cpu, Activity, Zap, Clock, ShieldCheck, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-green-500/10 text-[#00ff9d]">
                            <Cpu size={24} />
                        </div>
                        <div>
                            <div className="text-[var(--text-secondary)] text-sm">Active GPUs</div>
                            <div className="text-2xl font-bold font-mono">1,024</div>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-blue-500/10 text-blue-500">
                            <Zap size={24} />
                        </div>
                        <div>
                            <div className="text-[var(--text-secondary)] text-sm">TPU Load</div>
                            <div className="text-2xl font-bold font-mono">84%</div>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
                            <Activity size={24} />
                        </div>
                        <div>
                            <div className="text-[var(--text-secondary)] text-sm">Fabric Bandwidth</div>
                            <div className="text-2xl font-bold font-mono">400 Tb/s</div>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-green-500/10 text-green-500">
                            <ShieldCheck size={24} />
                        </div>
                        <div>
                            <div className="text-[var(--text-secondary)] text-sm">System Health</div>
                            <div className="text-2xl font-bold font-mono text-[#00ff9d]">OPTIMAL</div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Active Workloads List */}
                <div className="lg:col-span-2">
                    <Card title="Active Workloads" action={<Button variant="ghost" className="text-xs">View All</Button>}>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-[var(--text-secondary)] text-xs border-b border-[var(--border-subtle)]">
                                        <th className="py-3 font-medium">JOB ID</th>
                                        <th className="py-3 font-medium">USER</th>
                                        <th className="py-3 font-medium">RESOURCES</th>
                                        <th className="py-3 font-medium">STATUS</th>
                                        <th className="py-3 font-medium text-right">RUNTIME</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {[
                                        { id: 'job-8821', user: 'alice-dev', res: '8x H100', status: 'Running', time: '2h 14m' },
                                        { id: 'job-9902', user: 'bob-ml', res: '32x TPU v5', status: 'Queued', time: '-' },
                                        { id: 'job-7734', user: 'charlie-ops', res: '16x A100', status: 'Finishing', time: '18h 45m' },
                                        { id: 'job-5511', user: 'dave-research', res: '64x H100', status: 'Running', time: '4d 2h' },
                                    ].map((job) => (
                                        <tr key={job.id} className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--bg-tertiary)] transition-colors">
                                            <td className="py-4 font-mono text-[var(--text-primary)]">{job.id}</td>
                                            <td className="py-4 text-[var(--text-muted)]">{job.user}</td>
                                            <td className="py-4 font-mono text-[var(--accent-secondary)]">{job.res}</td>
                                            <td className="py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium
                          ${job.status === 'Running' ? 'bg-green-500/10 text-green-400' :
                                                        job.status === 'Queued' ? 'bg-yellow-500/10 text-yellow-400' :
                                                            'bg-blue-500/10 text-blue-400'}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${job.status === 'Running' ? 'bg-green-400 animate-pulse' :
                                                        job.status === 'Queued' ? 'bg-yellow-400' : 'bg-blue-400'}`}></span>
                                                    {job.status}
                                                </span>
                                            </td>
                                            <td className="py-4 text-right font-mono text-[var(--text-secondary)]">{job.time}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* System Alerts / Notifications */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <Card title="System Alerts">
                        <div className="space-y-4">
                            <div className="flex gap-3 items-start p-3 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-subtle)]">
                                <AlertTriangle className="text-yellow-500 shrink-0" size={18} />
                                <div>
                                    <div className="text-sm font-medium text-[var(--text-primary)]">High Latency Detected</div>
                                    <div className="text-xs text-[var(--text-secondary)] mt-1">Zone B fabric interconnect showing &gt;15ms spikes.</div>
                                    <div className="text-xs text-[var(--text-muted)] mt-2">12 mins ago</div>
                                </div>
                            </div>
                            <div className="flex gap-3 items-start p-3 bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-subtle)]">
                                <Clock className="text-blue-500 shrink-0" size={18} />
                                <div>
                                    <div className="text-sm font-medium text-[var(--text-primary)]">Maintenance Scheduled</div>
                                    <div className="text-xs text-[var(--text-secondary)] mt-1">TPU Pod v4-12 scheduled for OS patch.</div>
                                    <div className="text-xs text-[var(--text-muted)] mt-2">2h ago</div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
                            <Button variant="secondary" className="w-full text-xs">View All Logs</Button>
                        </div>
                    </Card>

                    {/* Quick Actions */}
                    <Card title="Quick Actions">
                        <div className="grid grid-cols-2 gap-3">
                            <Button variant="primary" className="text-xs">New Job</Button>
                            <Button variant="secondary" className="text-xs">Add Resources</Button>
                            <Button variant="secondary" className="text-xs">Run Diags</Button>
                            <Button variant="secondary" className="text-xs text-red-400 border-red-900/30 hover:bg-red-900/20">Kill Job</Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
