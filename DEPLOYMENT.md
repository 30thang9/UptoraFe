# Uptora Frontend Deployment Guide

## Development Setup

### Prerequisites
- Node.js 20.19.0 or higher
- npm or yarn package manager
- UptoraBe backend running on port 5082

### Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Access the application:**
   - Frontend: http://localhost:5173
   - Test Page: http://localhost:5173/test

## Environment Configuration

### Development (.env.local)
```env
VITE_API_BASE_URL=http://localhost:5082/api
```

### Production (.env.production)
```env
VITE_API_BASE_URL=https://api.uptora.com/api
```

## Building for Production

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Preview the build:**
   ```bash
   npm run preview
   ```

3. **Deploy the `dist` folder to your web server**

## Docker Deployment

### Dockerfile
```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  uptora-fe:
    build: .
    ports:
      - "3000:80"
    environment:
      - VITE_API_BASE_URL=http://uptora-be:5082/api
    depends_on:
      - uptora-be
```

## Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /usr/share/nginx/html;
    index index.html;
    
    # Handle client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # API proxy
    location /api/ {
        proxy_pass http://uptora-be:5082/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Testing the Application

### 1. Test Page
Visit `http://localhost:5173/test` to see:
- Application status
- Backend connectivity
- Available routes

### 2. Authentication Flow
1. Go to `http://localhost:5173/register`
2. Create a new account
3. Login at `http://localhost:5173/login`
4. Access protected routes

### 3. Backend Integration
Ensure the UptoraBe backend is running:
```bash
cd ../UptoraBe
dotnet run --project src/Presentation/Uptora.WebAPI
```

## Troubleshooting

### Common Issues

1. **Node.js Version Warning**
   - Upgrade to Node.js 20.19.0 or higher
   - Or use `--legacy-peer-deps` flag

2. **Backend Connection Failed**
   - Check if UptoraBe is running on port 5082
   - Verify CORS settings in backend
   - Check API base URL configuration

3. **Build Errors**
   - Clear node_modules and reinstall
   - Check TypeScript errors
   - Verify all imports are correct

4. **Styling Issues**
   - Ensure Tailwind CSS is properly configured
   - Check if all CSS classes are available
   - Verify PostCSS configuration

### Debug Commands

```bash
# Check for TypeScript errors
npx tsc --noEmit

# Check for linting errors
npm run lint

# Check build output
npm run build && npm run preview

# Check dependencies
npm audit
```

## Performance Optimization

### Build Optimizations
- Code splitting with React.lazy()
- Tree shaking for unused code
- Image optimization
- Bundle analysis with `npm run build -- --analyze`

### Runtime Optimizations
- React Query caching
- Memoization with React.memo()
- Virtual scrolling for large lists
- Lazy loading of components

## Security Considerations

- JWT tokens stored in localStorage
- HTTPS in production
- Content Security Policy headers
- XSS protection
- CSRF protection via SameSite cookies

## Monitoring

- Error tracking with Sentry
- Performance monitoring
- User analytics
- API response time monitoring
