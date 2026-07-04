<template>
  <div class="text-xs leading-relaxed text-gray-700 font-tahoma">
    <div class="flex flex-wrap gap-3 mb-5">
      <div class="flex flex-col items-center gap-1 text-center">
        <img src="/img/icons/projects/tools/javascript.svg" alt="TypeScript" class="w-9 h-9" />
        <p class="font-bold text-xxs">TypeScript</p>
      </div>
      <div class="flex flex-col items-center gap-1 text-center">
        <img src="/img/icons/projects/tools/docker.svg" alt="Cloud Run" class="w-9 h-9" />
        <p class="font-bold text-xxs">Cloud Run</p>
      </div>
      <div class="flex flex-col items-center gap-1 text-center">
        <img src="/img/icons/projects/tools/web.svg" alt="FastAPI" class="w-9 h-9" />
        <p class="font-bold text-xxs">FastAPI</p>
      </div>
    </div>
    <h3 class="font-bold text-sm text-blue-900 mb-2 border-b border-gray-200 pb-1">Context</h3>
    <p class="mb-3">FlowSync AI is a real-time crowd management platform designed for large-scale venues and events with 100,000+ attendees. It combines density signals, route recommendation algorithms, and live operator alerting into a single dashboard.</p>
    <p class="mb-3">The platform processes crowd flow data in real time, detects bottlenecks, and proactively recommends alternate navigation paths to reduce congestion.</p>
    <h3 class="font-bold text-sm text-blue-900 mb-2 mt-4 border-b border-gray-200 pb-1">Key Features</h3>
    <ul class="list-disc ml-4 space-y-1 mb-4">
      <li>Real-time route recommendations via Google Maps integration</li>
      <li>Density-based crowd signal processing with FastAPI backend</li>
      <li>Operator alert dashboard for proactive crowd control</li>
      <li>Deployed on Google Cloud Run for scalable serverless execution</li>
    </ul>
  </div>
</template>

