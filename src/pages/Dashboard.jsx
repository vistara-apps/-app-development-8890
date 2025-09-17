import React from 'react'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { AlertTriangle, DollarSign, TrendingUp, Shield, Clock, Users } from 'lucide-react'
import { mockErrors, mockMetrics } from '../data/mockData'
import { format } from 'date-fns'

const Dashboard = () => {
  const recentErrors = mockErrors.slice(0, 5)

  const StatCard = ({ title, value, icon: Icon, trend, variant = 'default' }) => (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-caption">{title}</p>
          <p className={`text-2xl font-bold ${variant === 'destructive' ? 'text-destructive' : variant === 'success' ? 'text-success' : 'text-text'}`}>
            {value}
          </p>
          {trend && (
            <p className={`text-sm flex items-center mt-1 ${trend.positive ? 'text-success' : 'text-destructive'}`}>
              <TrendingUp className="h-4 w-4 mr-1" />
              {trend.value}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${variant === 'destructive' ? 'bg-destructive/10' : variant === 'success' ? 'bg-success/10' : 'bg-primary/10'}`}>
          <Icon className={`h-6 w-6 ${variant === 'destructive' ? 'text-destructive' : variant === 'success' ? 'text-success' : 'text-primary'}`} />
        </div>
      </div>
    </Card>
  )

  const getSeverityBadge = (severity) => {
    const variants = {
      critical: 'destructive',
      error: 'warning',
      warning: 'info',
      info: 'default'
    }
    return <Badge variant={variants[severity]}>{severity}</Badge>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-headline mb-2">Dashboard</h1>
        <p className="text-body text-muted">Monitor your application's health and revenue impact in real-time</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Errors (24h)"
          value={mockMetrics.totalErrors}
          icon={AlertTriangle}
          variant="destructive"
          trend={{ value: '+12% from yesterday', positive: false }}
        />
        <StatCard
          title="Critical Errors"
          value={mockMetrics.criticalErrors}
          icon={Shield}
          variant="destructive"
        />
        <StatCard
          title="Revenue at Risk"
          value={`$${mockMetrics.revenueAtRisk.toLocaleString()}`}
          icon={DollarSign}
          variant="destructive"
        />
        <StatCard
          title="Recovered Revenue"
          value={`$${mockMetrics.recoveredRevenue.toLocaleString()}`}
          icon={TrendingUp}
          variant="success"
          trend={{ value: '+23% this week', positive: true }}
        />
      </div>

      {/* Recent Errors */}
      <Card 
        header={
          <div className="flex items-center justify-between">
            <h2 className="text-subheading">Recent Critical Errors</h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
              <span className="text-caption">Live Updates</span>
            </div>
          </div>
        }
      >
        <div className="space-y-4">
          {recentErrors.map((error) => (
            <div key={error.error_id} className="flex items-start space-x-4 p-4 bg-background/50 rounded-lg">
              <div className="flex-shrink-0 mt-1">
                {getSeverityBadge(error.severity)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-text truncate">{error.message}</h3>
                  <div className="flex items-center space-x-2 text-caption">
                    <Clock className="h-4 w-4" />
                    <span>{format(error.timestamp, 'HH:mm:ss')}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-caption">
                  <span>{error.url}</span>
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      ${error.revenue_impact_score}
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {error.user_id}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Error Trend Chart */}
      <Card header={<h2 className="text-subheading">Error Trends (Last 7 Days)</h2>}>
        <div className="space-y-4">
          {mockMetrics.errorTrend.slice(-7).map((day, index) => (
            <div key={day.date} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
              <span className="text-sm font-medium">{format(new Date(day.date), 'MMM dd')}</span>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-destructive rounded-full"></div>
                  <span className="text-sm">{day.errors} errors</span>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-muted" />
                  <span className="text-sm">${day.revenue_lost}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default Dashboard