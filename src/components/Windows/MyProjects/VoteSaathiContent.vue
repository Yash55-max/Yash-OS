<template>
  <div class="text-xs leading-relaxed text-gray-700 font-tahoma">
    <div class="flex flex-wrap gap-3 mb-5">
      <div class="flex flex-col items-center gap-1"><img src="/img/icons/projects/tools/vuejs.svg" class="w-9 h-9" /><p class="font-bold text-xxs">Next.js 15</p></div>
      <div class="flex flex-col items-center gap-1"><img src="/img/icons/projects/tools/web.svg" class="w-9 h-9" /><p class="font-bold text-xxs">FastAPI</p></div>
      <div class="flex flex-col items-center gap-1"><img src="/img/icons/projects/tools/docker.svg" class="w-9 h-9" /><p class="font-bold text-xxs">Firebase</p></div>
    </div>
    <h3 class="font-bold text-sm text-blue-900 mb-2 border-b border-gray-200 pb-1">Context</h3>
    <p class="mb-3">Vote Saathi is a location-aware election assistance platform that helps Indian voters find polling booth locations, check voter registration status, and get AI-powered guidance on the voting process.</p>
    <p class="mb-3">The backend uses TTL caching and strict Firestore query limits to keep API latency low even under high election-day traffic loads.</p>
    <h3 class="font-bold text-sm text-blue-900 mb-2 mt-4 border-b border-gray-200 pb-1">Key Features</h3>
    <ul class="list-disc ml-4 space-y-1 mb-4">
      <li>Location-aware booth lookup with Google Maps integration</li>
      <li>Gemini API for multilingual AI voting guidance</li>
      <li>BigQuery analytics for election data aggregation</li>
      <li>TTL caching to handle election-day traffic spikes</li>
    </ul>
  </div>
</template>

