// Kernel-Runtime.ts
// Beast System 3.0 — Kernel Runtime

export class KernelRuntime {
  constructor(
    activationGraph,
    safetyHalt,
    fallbackRouter,
    successRouter,
    sovereignRuntime,
    adaptiveLoop,
    governanceCycle,
    bindingHub
  ) {
    this.activationGraph = activationGraph;
    this.safetyHalt = safetyHalt;
    this.fallbackRouter = fallbackRouter;
    this.successRouter = successRouter;
    this.sovereignRuntime = sovereignRuntime;
    this.adaptiveLoop = adaptiveLoop;
    this.governanceCycle = governanceCycle;
    this.bindingHub = bindingHub;

    this.running = false;
  }

  // ---- BOOT SEQUENCE ----
  async boot() {
    const deps = await this.activationGraph.checkDependencies();

    if (!deps.ok) {
      return await this.fallbackRouter.enforceFallback();
    }

    const safety = await this.safetyHalt.evaluate();

    if (safety.halt) {
      return await this.fallbackRouter.enforceFallback();
    }

    return await this.successRouter.transitionToOperationalMode();
  }

  // ---- START FULL RUNTIME ----
  async start() {
    const bootResult = await this.boot();

    if (bootResult.mode && bootResult.mode.includes("MODE")) {
      // fallback mode triggered
      return bootResult;
    }

    // successful activation → start sovereign runtime
    this.running = true;

    this.sovereignRuntime.start();
    this.adaptiveLoop.start();
    this.governanceCycle.start();

    this.runKernelHeartbeat();

    return "Kernel Runtime Started";
  }

  // ---- STOP RUNTIME ----
  stop() {
    this.running = false;
    this.sovereignRuntime.stop();
    this.adaptiveLoop.stop();
    this.governanceCycle.stop();
  }

  // ---- KERNEL HEARTBEAT ----
  async runKernelHeartbeat() {
    while (this.running) {
      await this.bindingHub.runRoutingSweep();
      await this.sleep(1500); // 1.5s kernel heartbeat
    }
  }

  // ---- Utility Sleep ----
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
