const { spawn } = require("child_process");

const services = [
  { name: "SUPER-ADMIN", port: 3000, prefix: "\x1b[32m[SUPER-ADMIN:3000]\x1b[0m" },
  { name: "ADMIN-VENDOR", port: 4000, prefix: "\x1b[34m[ADMIN-VENDOR:4000]\x1b[0m" },
  { name: "USER-PORTAL", port: 3005, prefix: "\x1b[33m[USER-PORTAL:3005]\x1b[0m" },
];

console.log("\x1b[1m\x1b[36m%s\x1b[0m", "==================================================");
console.log("\x1b[1m\x1b[36m%s\x1b[0m", " 🚀 Starting ReCell Multi-Portal Architecture ");
console.log("\x1b[1m\x1b[36m%s\x1b[0m", "==================================================");
console.log("  • Super Admin:       http://localhost:3000");
console.log("  • Admin & Vendor:    http://localhost:4000 (with RBAC)");
console.log("  • Customer Portal:   http://localhost:3005");
console.log("--------------------------------------------------\n");

const isWin = process.platform === "win32";
const npmCmd = isWin ? "npx.cmd" : "npx";

function startService(service) {
  const env = {
    ...process.env,
    PORT: service.port.toString(),
    NEXT_DIST_DIR: `.next-${service.port}`,
  };

  const child = spawn(`npx next dev -p ${service.port}`, [], {
    shell: true,
    stdio: ["pipe", "pipe", "pipe"],
    env,
  });

  child.stdout.on("data", (data) => {
    process.stdout.write(`${service.prefix} ${data}`);
  });

  child.stderr.on("data", (data) => {
    process.stderr.write(`${service.prefix} ${data}`);
  });

  child.on("close", (code) => {
    console.log(`${service.prefix} exited with code ${code}`);
  });

  return child;
}

// Stagger startups to prevent PostCSS subprocess resource contention
const STAGGER_DELAY_MS = 3000;
services.forEach((service, index) => {
  setTimeout(() => {
    console.log(`Starting ${service.name} on port ${service.port}...`);
    startService(service);
  }, index * STAGGER_DELAY_MS);
});
