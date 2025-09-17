export const mockErrors = [
  {
    error_id: '1',
    timestamp: new Date('2024-01-15T10:30:00Z'),
    message: 'Payment processing failed: Invalid credit card',
    stacktrace: 'TypeError: Cannot read property \'number\' of undefined\n    at processPayment (checkout.js:45:12)\n    at handleSubmit (checkout.js:23:8)',
    severity: 'critical',
    user_id: 'user_123',
    session_id: 'session_456',
    url: '/checkout',
    browser: 'Chrome 120.0.0.0',
    os: 'Windows 10',
    revenue_impact_score: 250.00,
    root_cause_ai: 'The payment form validation is not properly checking for card number existence before processing. This occurs when users submit the form too quickly.',
    status: 'open'
  },
  {
    error_id: '2',
    timestamp: new Date('2024-01-15T09:15:00Z'),
    message: 'Failed to load product images',
    stacktrace: 'NetworkError: Failed to fetch\n    at loadImages (product.js:78:5)\n    at componentDidMount (product.js:45:3)',
    severity: 'error',
    user_id: 'user_789',
    session_id: 'session_101',
    url: '/product/laptop-pro',
    browser: 'Safari 17.2',
    os: 'macOS Sonoma',
    revenue_impact_score: 85.50,
    root_cause_ai: 'CDN timeout issues causing image load failures. Users are likely to abandon product pages without images.',
    status: 'acknowledged'
  },
  {
    error_id: '3',
    timestamp: new Date('2024-01-15T08:45:00Z'),
    message: 'Search functionality not responding',
    stacktrace: 'ReferenceError: searchIndex is not defined\n    at performSearch (search.js:12:3)\n    at onClick (search.js:67:9)',
    severity: 'warning',
    user_id: 'user_321',
    session_id: 'session_654',
    url: '/search',
    browser: 'Firefox 121.0',
    os: 'Ubuntu 22.04',
    revenue_impact_score: 45.20,
    root_cause_ai: 'Search index initialization failed. This prevents users from finding products efficiently.',
    status: 'open'
  }
]

export const mockWorkflows = [
  {
    workflow_id: '1',
    name: 'Checkout Error Recovery',
    trigger_condition: { error_type: 'payment_failed', url: '/checkout' },
    action: { type: 'offer_discount', value: '10%', message: 'Having trouble? Get 10% off your order!' },
    enabled: true,
    creation_date: new Date('2024-01-10T00:00:00Z'),
    last_executed: new Date('2024-01-15T10:30:00Z')
  },
  {
    workflow_id: '2',
    name: 'Image Load Failure Support',
    trigger_condition: { error_type: 'network_error', context: 'product_images' },
    action: { type: 'show_chat', message: 'Need help viewing products? Chat with our support team!' },
    enabled: true,
    creation_date: new Date('2024-01-08T00:00:00Z'),
    last_executed: new Date('2024-01-15T09:15:00Z')
  },
  {
    workflow_id: '3',
    name: 'Search Error Alternative',
    trigger_condition: { error_type: 'search_failed' },
    action: { type: 'show_categories', message: 'Browse our popular categories while we fix the search' },
    enabled: false,
    creation_date: new Date('2024-01-12T00:00:00Z'),
    last_executed: null
  }
]

export const mockSessionReplays = [
  {
    session_id: 'session_456',
    user_id: 'user_123',
    start_timestamp: new Date('2024-01-15T10:25:00Z'),
    end_timestamp: new Date('2024-01-15T10:35:00Z'),
    events: [
      { type: 'click', target: '#checkout-btn', timestamp: '10:30:00' },
      { type: 'input', target: '#card-number', value: '****', timestamp: '10:30:15' },
      { type: 'error', message: 'Payment processing failed', timestamp: '10:30:30' }
    ],
    network_logs: [
      { method: 'POST', url: '/api/payment', status: 500, timestamp: '10:30:29' }
    ],
    console_logs: [
      { level: 'error', message: 'Cannot read property number of undefined', timestamp: '10:30:30' }
    ],
    user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0'
  }
]

export const mockMetrics = {
  totalErrors: 156,
  criticalErrors: 23,
  revenueAtRisk: 12450.50,
  recoveredRevenue: 3280.75,
  errorTrend: [
    { date: '2024-01-08', errors: 45, revenue_lost: 1200 },
    { date: '2024-01-09', errors: 52, revenue_lost: 1450 },
    { date: '2024-01-10', errors: 38, revenue_lost: 980 },
    { date: '2024-01-11', errors: 67, revenue_lost: 1890 },
    { date: '2024-01-12', errors: 43, revenue_lost: 1150 },
    { date: '2024-01-13', errors: 58, revenue_lost: 1620 },
    { date: '2024-01-14', errors: 71, revenue_lost: 2100 },
    { date: '2024-01-15', errors: 89, revenue_lost: 2640 }
  ]
}