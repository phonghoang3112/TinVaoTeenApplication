// Import and initialize Vercel Speed Insights
import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Speed Insights
injectSpeedInsights({
  // Enable debug mode in development
  debug: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1',
  
  // Set sample rate to 100% to capture all events
  sampleRate: 1,
  
  // Optional: Use beforeSend to filter sensitive data if needed
  // beforeSend: (data) => {
  //   if (data.url.includes('/sensitive-path')) {
  //     return null;
  //   }
  //   return data;
  // },
});
