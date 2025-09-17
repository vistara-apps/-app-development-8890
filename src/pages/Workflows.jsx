import React, { useState } from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import Button from '../components/Button'
import Badge from '../components/Badge'
import { mockWorkflows } from '../data/mockData'
import { format } from 'date-fns'
import { Plus, Play, Settings, Zap } from 'lucide-react'

const Workflows = () => {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newWorkflow, setNewWorkflow] = useState({
    name: '',
    trigger: '',
    action: '',
    enabled: true
  })

  const getStatusBadge = (enabled) => {
    return <Badge variant={enabled ? 'success' : 'default'}>{enabled ? 'Active' : 'Inactive'}</Badge>
  }

  const columns = [
    {
      key: 'name',
      header: 'Workflow Name',
      sortable: true,
      render: (value, row) => (
        <div>
          <p className="font-medium text-sm">{value}</p>
          <p className="text-caption text-xs">
            {row.trigger_condition.error_type} → {row.action.type}
          </p>
        </div>
      )
    },
    {
      key: 'trigger_condition',
      header: 'Trigger',
      render: (value) => (
        <div className="text-sm">
          <p>Error: {value.error_type}</p>
          {value.url && <p className="text-caption">URL: {value.url}</p>}
          {value.context && <p className="text-caption">Context: {value.context}</p>}
        </div>
      )
    },
    {
      key: 'action',
      header: 'Action',
      render: (value) => (
        <div className="text-sm">
          <p className="font-medium">{value.type.replace('_', ' ')}</p>
          {value.value && <p className="text-caption">Value: {value.value}</p>}
          <p className="text-caption italic">"{value.message}"</p>
        </div>
      )
    },
    {
      key: 'enabled',
      header: 'Status',
      sortable: true,
      render: (value) => getStatusBadge(value)
    },
    {
      key: 'last_executed',
      header: 'Last Executed',
      sortable: true,
      render: (value) => (
        <span className="text-sm">
          {value ? format(value, 'MMM dd, HH:mm') : 'Never'}
        </span>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Play className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ]

  const handleCreateWorkflow = (e) => {
    e.preventDefault()
    // Handle workflow creation
    setShowCreateForm(false)
    setNewWorkflow({ name: '', trigger: '', action: '', enabled: true })
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-headline mb-2">Conversion Rescue Workflows</h1>
          <p className="text-body text-muted">Automate actions to help users complete purchases when errors occur</p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Workflow
        </Button>
      </div>

      {/* Workflow Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-text">{mockWorkflows.length}</p>
            <p className="text-caption">Total Workflows</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-success">{mockWorkflows.filter(w => w.enabled).length}</p>
            <p className="text-caption">Active</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-primary">47</p>
            <p className="text-caption">Executions (24h)</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-success">$3,280</p>
            <p className="text-caption">Revenue Recovered</p>
          </div>
        </Card>
      </div>

      {/* Workflows Table */}
      <Card header={<h2 className="text-subheading">Configured Workflows</h2>}>
        <DataTable data={mockWorkflows} columns={columns} variant="sortable" />
      </Card>

      {/* Create Workflow Form */}
      {showCreateForm && (
        <Card 
          header={
            <div className="flex items-center justify-between">
              <h2 className="text-subheading">Create New Workflow</h2>
              <Button variant="ghost" onClick={() => setShowCreateForm(false)}>×</Button>
            </div>
          }
        >
          <form onSubmit={handleCreateWorkflow} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Workflow Name</label>
                <input
                  type="text"
                  value={newWorkflow.name}
                  onChange={(e) => setNewWorkflow({ ...newWorkflow, name: e.target.value })}
                  className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="e.g., Cart Abandonment Recovery"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Trigger Condition</label>
                <select
                  value={newWorkflow.trigger}
                  onChange={(e) => setNewWorkflow({ ...newWorkflow, trigger: e.target.value })}
                  className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="">Select trigger...</option>
                  <option value="payment_failed">Payment Failed</option>
                  <option value="network_error">Network Error</option>
                  <option value="form_validation">Form Validation Error</option>
                  <option value="timeout">Request Timeout</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Recovery Action</label>
              <select
                value={newWorkflow.action}
                onChange={(e) => setNewWorkflow({ ...newWorkflow, action: e.target.value })}
                className="w-full px-3 py-2 border border-muted/30 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">Select action...</option>
                <option value="offer_discount">Offer Discount Code</option>
                <option value="show_chat">Show Live Chat</option>
                <option value="retry_action">Auto-retry Action</option>
                <option value="alternative_flow">Show Alternative Flow</option>
              </select>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-medium">Workflow Preview</h3>
              <div className="p-4 bg-background border border-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <Zap className="h-4 w-4 text-warning" />
                    <span className="text-sm">When</span>
                  </div>
                  <span className="text-sm font-medium">
                    {newWorkflow.trigger || 'trigger condition'} occurs
                  </span>
                </div>
                <div className="flex items-center space-x-3 mt-2">
                  <div className="flex items-center space-x-2">
                    <Play className="h-4 w-4 text-primary" />
                    <span className="text-sm">Then</span>
                  </div>
                  <span className="text-sm font-medium">
                    {newWorkflow.action || 'recovery action'} for the user
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-4">
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
              <Button type="submit">
                Create Workflow
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Popular Workflow Templates */}
      <Card header={<h2 className="text-subheading">Popular Workflow Templates</h2>}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 border border-muted/30 rounded-lg hover:bg-background/50 cursor-pointer transition-colors">
            <h3 className="font-medium text-sm mb-2">Checkout Error Recovery</h3>
            <p className="text-caption mb-3">Offer discount when payment fails</p>
            <Button variant="outline" size="sm">Use Template</Button>
          </div>
          
          <div className="p-4 border border-muted/30 rounded-lg hover:bg-background/50 cursor-pointer transition-colors">
            <h3 className="font-medium text-sm mb-2">Network Issue Support</h3>
            <p className="text-caption mb-3">Show live chat for connection errors</p>
            <Button variant="outline" size="sm">Use Template</Button>
          </div>
          
          <div className="p-4 border border-muted/30 rounded-lg hover:bg-background/50 cursor-pointer transition-colors">
            <h3 className="font-medium text-sm mb-2">Form Error Assistance</h3>
            <p className="text-caption mb-3">Guide users through form completion</p>
            <Button variant="outline" size="sm">Use Template</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Workflows