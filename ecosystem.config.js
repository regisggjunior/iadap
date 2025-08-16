module.exports = {
  apps: [
    {
      name: 'iadap',
      script: 'npm',
      args: 'start',
      cwd: '/var/www/iadap',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 5001,
        HOST: '127.0.0.1'
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 5001,
        HOST: '127.0.0.1'
      },
      log_file: '/var/log/pm2/iadap.log',
      out_file: '/var/log/pm2/iadap-out.log',
      error_file: '/var/log/pm2/iadap-error.log',
      time: true,
      merge_logs: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      // Health check
      health_check_http: {
        enable: true,
        endpoint: 'http://localhost:5001/api/health',
        timeout: 5000,
        interval: 30000
      },
      // Graceful shutdown
      kill_timeout: 5000,
      wait_ready: true,
      listen_timeout: 8000,
      // Auto-restart on memory usage
      max_restarts: 10,
      min_uptime: '10s',
      // Environment variables
      source_map_support: true,
      instance_var: 'INSTANCE_ID'
    },
    {
      name: 'iadap-staging',
      script: 'npm',
      args: 'start',
      cwd: '/var/www/iadap',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env: {
        NODE_ENV: 'staging',
        PORT: 5002,
        HOST: '127.0.0.1'
      },
      log_file: '/var/log/pm2/iadap-staging.log',
      out_file: '/var/log/pm2/iadap-staging-out.log',
      error_file: '/var/log/pm2/iadap-staging-error.log',
      time: true
    }
  ],
  
  deploy: {
    production: {
      user: 'root',
      host: ['your-server-ip'],
      ref: 'origin/main',
      repo: 'git@github.com:your-username/iadap.git',
      path: '/var/www/iadap',
      'post-deploy': 'npm install && npm run build && pm2 reload ecosystem.config.js --env production',
      'pre-setup': 'apt update && apt install git curl nodejs npm postgresql-client -y'
    },
    staging: {
      user: 'root', 
      host: ['your-server-ip'],
      ref: 'origin/develop',
      repo: 'git@github.com:your-username/iadap.git',
      path: '/var/www/iadap-staging',
      'post-deploy': 'npm install && npm run build && pm2 reload ecosystem.config.js --env staging'
    }
  }
}