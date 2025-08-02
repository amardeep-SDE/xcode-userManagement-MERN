// testRedis.js
const redis = require('./config/redisClient');

redis.set("health_check", "ok", (err, result) => {
  if (err) {
    console.error("❌ Redis SET error:", err);
  } else {
    console.log("✅ Redis SET success:", result);
  }

  redis.quit();
});
