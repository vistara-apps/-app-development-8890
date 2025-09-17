import React from 'react'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { mockMetrics, mockErrors } from '../data/mockData'
import { TrendingUp, TrendingDown, DollarSign, AlertTriangle, Users, Clock } from 'lucide-react'
import { format, subDays } from 'date-fns'

const Analytics = () => {
  const generateTrendData = () => {
    return Array.from({ length: 30 }, (_, i) => {
      const date = subDays(new Date(), 29 - i)
      return {
        date: format(date, 'MMM dd'),
        errors: Math.floor(Math.random() * 100) + 20,
        revenue_lost: Math.floor(Math.random() * 3000) + 500,
        recovered: Math.floor(Math.random() * 1000) + 200
      }
    })
  }

  const trendData = generateTrendData()

  const MetricCard = ({ title, value, change, trend, icon: Icon, format: formatValue }) => (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${trend === 'up' ? 'bg-success/10' : trend === 'down' ? 'bg-destructive/10' : 'bg-primary/10'}`}>
          <Icon className={`h-5 w-5 ${trend === 'up' ? 'text-success' : trend === 'down' ? 'text-destructive' : 'text-primary'}`} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 ${trend === 'up' ? 'text-success' : 'text-destructive'}`}>
            {trend === 'up' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span className="text-sm font-medium">{change}</span>
          </div>
        )}
      </div>
      <div>
        <p className="text-caption mb-1">{title}</p>
        <p className="text-2xl font-bold">{formatValue ? formatValue(value) : value}</p>
      </div>
    </Card>
  )

  const errorsByType = mockErrors.reduce((acc, error) => {
    acc[error.severity] = (acc[error.severity] || 0) + 1
    return acc
  }, {})

  const topErrors = mockErrors
    .sort((a, b) => b.revenue_impact_score - a.revenue_impact_score)
    .slice(0, 5)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-headline mb-2">Analytics & Insights</h1>
        <p className="text-body text-muted">Comprehensive analysis of error patterns and revenue recovery performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Revenue at Risk"
          value={12450.50}
          change="+15%"
          trend="down"
          icon={DollarSign}
          format={(value) => `$${value.toLocaleString()}`}
        />
        <MetricCard
          title="Revenue Recovered"
          value={3280.75}
          change="+23%"
          trend="up"
          icon={TrendingUp}
          format={(value) => `$${value.toLocaleString()}`}
        />
        <MetricCard
          title="Error Rate"
          value={2.4}
          change="-5%"
          trend="up"
          icon={AlertTriangle}
          format={(value) => `${value}%`}
        />
        <MetricCard
          title="Affected Users"
          value={847}
          change="+8%"
          trend="down"
          icon={Users}
        />
      </div>

      {/* Revenue Recovery Trend */}
      <Card header={<h2 className="text-subheading">Revenue Recovery Trend (30 Days)</h2>}>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-success">68%</p>
              <p className="text-caption">Recovery Rate</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">$28K</p>
              <p className="text-caption">Total Recovered</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-text">1.8s</p>
              <p className="text-caption">Avg. Response Time</p>
            </div>
          </div>
          
          {/* Simple trend visualization */}
          <div className="relative h-64 bg-background/50 rounded-lg p-4">
            <div className="absolute inset-4 flex items-end justify-between">
              {trendData.slice(-7).map((day, index) => (
                <div key={day.date} className="flex flex-col items-center">
                  <div 
                    className="bg-primary rounded-t-sm w-8 transition-all hover:bg-primary/80"
                    style={{ height: `${(day.recovered / 1000) * 100}px` }}
                  ></div>
                  <div 
                    className="bg-destructive/20 rounded-b-sm w-8"
                    style={{ height: `${(day.revenue_lost / 3000) * 50}px` }}
                  ></div>
                  <span className="text-xs text-caption mt-2">{day.date}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-6 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded"></div>
              <span>Revenue Recovered</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-destructive/20 rounded"></div>
              <span>Revenue at Risk</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Error Distribution */}
        <Card header={<h2 className="text-subheading">Error Distribution by Severity</h2>}>
          <div className="space-y-4">
            {Object.entries(errorsByType).map(([severity, count]) => {
              const percentage = (count / mockErrors.length) * 100
              const variants = {
                critical: 'destructive',
                error: 'warning',
                warning: 'info',
                info: 'default'
              }
              
              return (
                <div key={severity} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge variant={variants[severity]}>{severity}</Badge>
                      <span className="text-sm">{count} errors</span>
                    </div>
                    <span className="text-sm font-medium">{percentage.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        severity === 'critical' ? 'bg-destructive' :
                        severity === 'error' ? 'bg-warning' :
                        severity === 'warning' ? 'bg-info' : 'bg-muted'
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Top Revenue Impact Errors */}
        <Card header={<h2 className="text-subheading">Highest Revenue Impact Errors</h2>}>
          <div className="space-y-4">
            {topErrors.map((error, index) => (
              <div key={error.error_id} className="flex items-start space-x-3 p-3 bg-background/50 rounded-lg">
                <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-primary">{index + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{error.message}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-caption">{error.url}</span>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-4 w-4 text-destructive" />
                      <span className="text-sm font-medium text-destructive">${error.revenue_impact_score}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card header={<h2 className="text-subheading">Performance Insights</h2>}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="h-8 w-8 text-success" />
            </div>
            <h3 className="font-medium mb-2">Recovery Effectiveness</h3>
            <p className="text-caption">Your workflows recover 68% of at-risk revenue, 15% above industry average</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Clock className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-medium mb-2">Response Time</h3>
            <p className="text-caption">Average 1.8s response time for error detection and workflow trigger</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="h-8 w-8 text-warning" />
            </div>
            <h3 className="font-medium mb-2">Critical Error Reduction</h3>
            <p className="text-caption">23% reduction in critical errors over the past month</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Analytics