<template>
  <div class="text-xs leading-relaxed text-gray-700 font-tahoma">
    <div class="flex flex-wrap gap-3 mb-5">
      <div class="flex flex-col items-center gap-1"><img src="/img/icons/projects/tools/web.svg" class="w-9 h-9" /><p class="font-bold text-xxs">FastAPI</p></div>
      <div class="flex flex-col items-center gap-1"><img src="/img/icons/projects/tools/javascript.svg" class="w-9 h-9" /><p class="font-bold text-xxs">React</p></div>
      <div class="flex flex-col items-center gap-1"><img src="/img/icons/projects/tools/bash.svg" class="w-9 h-9" /><p class="font-bold text-xxs">NumPy</p></div>
    </div>
    <h3 class="font-bold text-sm text-blue-900 mb-2 border-b border-gray-200 pb-1">Context</h3>
    <p class="mb-3">PathDiverge is a full-stack simulation engine that runs 2,500+ Monte Carlo trajectories per execution request using NumPy vectorized operations to map probabilistic state transitions across decision paths.</p>
    <p class="mb-3">Users define decision nodes and probability weights; the engine generates trajectory distributions and renders visual confidence bands for each possible outcome path.</p>
    <h3 class="font-bold text-sm text-blue-900 mb-2 mt-4 border-b border-gray-200 pb-1">Key Features</h3>
    <ul class="list-disc ml-4 space-y-1 mb-4">
      <li>2,500+ Monte Carlo trajectories per run with NumPy</li>
      <li>Interactive path visualizations using Recharts</li>
      <li>Serverless FastAPI backend for simulation execution</li>
      <li>Deployed on Vercel</li>
    </ul>
  </div>
</template>

