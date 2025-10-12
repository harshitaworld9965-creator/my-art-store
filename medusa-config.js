module.exports = {
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    http: {
      storeCors: "*",
      adminCors: "*", 
      authCors: "*",
      jwtSecret: process.env.JWT_SECRET || "change-this-in-production",
      cookieSecret: process.env.COOKIE_SECRET || "change-this-in-production",
    }
  }
}
