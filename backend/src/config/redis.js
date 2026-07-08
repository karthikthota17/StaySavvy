import { createClient } from "redis";

// const client = createClient({
//     username: 'default',
//     password: 'j8iLpU841ugKvNc9AlchkDRXWO01QMw3',
//     socket: {
//         host: 'redis-16092.crce179.ap-south-1-1.ec2.redns.redis-cloud.com',
//         port: 16092
//     }
// });

// client.on('error', err => console.log('Redis Client Error', err));

// await client.connect();

// await client.set('foo', 'bar');
// const result = await client.get('foo');
// console.log(result)  // >>> bar

// Create a Redis client with authentication and connection details
let client;
if (process.env.REDIS_URL) {
  // Full URL includes credentials and host/port
  client = createClient({ 
    url: process.env.REDIS_URL,
    socket: {
      reconnectStrategy: (retries) => {
        if (retries > 2) return new Error('Max retries reached');
        return Math.min(retries * 50, 2000);
      }
    }
  });
} else {
  // Build from individual env vars, falling back to defaults used in .env
  const username = process.env.REDIS_USERNAME || "default";
  const password = process.env.REDIS_PASSWORD || "";
  const host = process.env.REDIS_HOST || "localhost";
  const port = process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379;
  client = createClient({
    username,
    password,
    socket: {
      host,
      port,
      reconnectStrategy: (retries) => {
        if (retries > 2) return new Error('Max retries reached');
        return Math.min(retries * 50, 2000);
      },
    },
  });
}

//* ---------- Event handling ---------- */
client.on("error", (err) => {
  console.error("Redis Client Error:", err.message);
});
client.on("connect", () => console.log("Connected to Redis successfully"));

// Wrap connect to prevent crashing the server
let isConnected = false;
try {
  await client.connect();
  isConnected = true;
} catch (err) {
  console.error("Failed to connect to Redis. Running without cache.", err.message);
  // Fallback mocks to prevent 500 errors in controllers
  client.get = async () => null;
  client.set = async () => 'OK';
  client.setEx = async () => 'OK';
  client.del = async () => 1;
  client.ping = async () => 'PONG';
  client.quit = async () => 'OK';
}

// Perform Redis operations without closing the connection
async function handleRedisOperations() {
  try {
    // Verify connection
    const pingResponse = await client.ping();
    console.log(`Ping response: ${pingResponse}`);

    // Set key-value pair
    await client.set("foo", "bar");
    console.log('Key "foo" set successfully');

    // Retrieve stored value
    const result = await client.get("foo");
    console.log(`Retrieved value: ${result}`);
  } catch (error) {
    console.error("Error interacting with Redis:", error);
  }
}

handleRedisOperations();

export default client;
