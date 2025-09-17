import React from 'react'
import { Brain, Loader2, AlertCircle } from 'lucide-react'
import Badge from './Badge'

const AIResponse = ({ variant = 'default', isLoading, error, rootCause, confidence, suggestions }) => {
  if (isLoading) {
    return (
      <div className="flex items-center space-x-3 p-4 bg-info/5 border border-info/20 rounded-lg">
        <Loader2 className="h-5 w-5 text-info animate-spin" />
        <span className="text-sm text-muted">AI is analyzing the error...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center space-x-3 p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
        <AlertCircle className="h-5 w-5 text-destructive" />
        <span className="text-sm text-destructive">AI analysis failed. Please try again.</span>
      </div>
    )
  }

  if (!rootCause) {
    return null
  }

  return (
    <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg space-y-3">
      <div className="flex items-center space-x-2">
        <Brain className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium text-primary">AI Root Cause Analysis</span>
        <Badge variant="info">{confidence}% confidence</Badge>
      </div>
      
      <div className="space-y-2">
        <div>
          <h4 className="text-sm font-medium text-text mb-1">Root Cause</h4>
          <p className="text-sm text-muted">{rootCause}</p>
        </div>
        
        {suggestions && suggestions.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-text mb-1">Suggested Actions</h4>
            <ul className="text-sm text-muted space-y-1">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-primary">•</span>
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default AIResponse