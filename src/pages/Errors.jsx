import React, { useState } from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import Badge from '../components/Badge'
import Button from '../components/Button'
import AIResponse from '../components/AIResponse'
import { mockErrors, mockSessionReplays } from '../data/mockData'
import { format } from 'date-fns'
import { ExternalLink, Play, DollarSign, Clock, Eye } from 'lucide-react'

const Errors = () => {
  const [selectedError, setSelectedError] = useState(null)
  const [aiAnalysisLoading, setAiAnalysisLoading] = useState(false)

  const handleAnalyzeError = async (error) => {
    setSelectedError(error)
    setAiAnalysisLoading(true)
    
    // Simulate AI analysis delay
    setTimeout(() => {
      setAiAnalysisLoading(false)
    }, 2000)
  }

  const getSeverityBadge = (severity) => {
    const variants = {
      critical: 'destructive',
      error: 'warning',
      warning: 'info',
      info: 'default'
    }
    return <Badge variant={variants[severity]}>{severity}</Badge>
  }

  const getStatusBadge = (status) => {
    const variants = {
      open: 'destructive',
      acknowledged: 'warning',
      resolved: 'success',
      ignored: 'default'
    }
    return <Badge variant={variants[status]}>{status}</Badge>
  }

  const columns = [
    {
      key: 'severity',
      header: 'Severity',
      sortable: true,
      render: (value) => getSeverityBadge(value)
    },
    {
      key: 'message',
      header: 'Error Message',
      sortable: true,
      render: (value, row) => (
        <div className="max-w-md">
          <p className="font-medium text-sm truncate">{value}</p>
          <p className="text-caption text-xs">{row.url}</p>
        </div>
      )
    },
    {
      key: 'timestamp',
      header: 'Time',
      sortable: true,
      render: (value) => (
        <div className="text-sm">
          <p>{format(value, 'MMM dd, HH:mm')}</p>
          <p className="text-caption">{format(value, 'yyyy')}</p>
        </div>
      )
    },
    {
      key: 'revenue_impact_score',
      header: 'Revenue Impact',
      sortable: true,
      render: (value) => (
        <div className="flex items-center space-x-1">
          <DollarSign className="h-4 w-4 text-muted" />
          <span className="font-medium">${value}</span>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (value) => getStatusBadge(value)
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleAnalyzeError(row)}
          >
            <Eye className="h-4 w-4 mr-1" />
            Analyze
          </Button>
        </div>
      )
    }
  ]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-headline mb-2">Error Monitoring</h1>
          <p className="text-body text-muted">Real-time tracking of application errors and their revenue impact</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-caption">Live Monitoring Active</span>
          </div>
        </div>
      </div>

      {/* Error Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-destructive">{mockErrors.filter(e => e.severity === 'critical').length}</p>
            <p className="text-caption">Critical Errors</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-warning">{mockErrors.filter(e => e.severity === 'error').length}</p>
            <p className="text-caption">Error Level</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-info">{mockErrors.filter(e => e.severity === 'warning').length}</p>
            <p className="text-caption">Warnings</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-success">{mockErrors.filter(e => e.status === 'resolved').length}</p>
            <p className="text-caption">Resolved</p>
          </div>
        </Card>
      </div>

      {/* Errors Table */}
      <Card header={<h2 className="text-subheading">Recent Errors</h2>}>
        <DataTable data={mockErrors} columns={columns} variant="sortable" />
      </Card>

      {/* Error Detail Modal */}
      {selectedError && (
        <Card 
          header={
            <div className="flex items-center justify-between">
              <h2 className="text-subheading">Error Analysis</h2>
              <Button variant="ghost" onClick={() => setSelectedError(null)}>×</Button>
            </div>
          }
        >
          <div className="space-y-6">
            {/* Error Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium mb-3">Error Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-caption">Message:</span>
                    <span className="text-sm font-medium">{selectedError.message}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-caption">Severity:</span>
                    {getSeverityBadge(selectedError.severity)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-caption">URL:</span>
                    <span className="text-sm">{selectedError.url}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-caption">Browser:</span>
                    <span className="text-sm">{selectedError.browser}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-3">Impact</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-caption">Revenue Impact:</span>
                    <span className="text-sm font-medium text-destructive">${selectedError.revenue_impact_score}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-caption">User ID:</span>
                    <span className="text-sm">{selectedError.user_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-caption">Session ID:</span>
                    <span className="text-sm">{selectedError.session_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-caption">Timestamp:</span>
                    <span className="text-sm">{format(selectedError.timestamp, 'MMM dd, yyyy HH:mm:ss')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stack Trace */}
            <div>
              <h3 className="text-sm font-medium mb-3">Stack Trace</h3>
              <pre className="bg-background p-4 rounded-lg text-sm overflow-x-auto border border-muted/20">
                {selectedError.stacktrace}
              </pre>
            </div>

            {/* AI Analysis */}
            <AIResponse
              isLoading={aiAnalysisLoading}
              rootCause={selectedError.root_cause_ai}
              confidence={95}
              suggestions={[
                'Add null check for card number before processing',
                'Implement client-side validation with better error messages',
                'Set up monitoring alerts for payment processing failures'
              ]}
            />

            {/* Session Replay */}
            {selectedError.session_id && (
              <div>
                <h3 className="text-sm font-medium mb-3">Session Replay</h3>
                <div className="bg-background p-4 rounded-lg border border-muted/20">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm">Session: {selectedError.session_id}</span>
                    <Button variant="outline" size="sm">
                      <Play className="h-4 w-4 mr-1" />
                      Watch Replay
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="text-caption">10:30:00 - </span>
                      User clicked checkout button
                    </div>
                    <div className="text-sm">
                      <span className="text-caption">10:30:15 - </span>
                      User entered credit card details
                    </div>
                    <div className="text-sm text-destructive">
                      <span className="text-caption">10:30:30 - </span>
                      Payment processing failed - {selectedError.message}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}

export default Errors