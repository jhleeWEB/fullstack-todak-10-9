// Redis Caching System
import redis from 'redis';

const client = redis.createClient({
  host: 'localhost',
  port: 6379
});

export const cacheKey = (prefix, id) => `${prefix}:${id}`;

export const getFromCache = async (key) => {
  return new Promise((resolve, reject) => {
    client.get(key, (err, data) => {
      if (err) reject(err);
      resolve(data ? JSON.parse(data) : null);
    });
  });
};

export const setToCache = async (key, value, ttl = 3600) => {
  return new Promise((resolve, reject) => {
    client.setex(key, ttl, JSON.stringify(value), (err) => {
      if (err) reject(err);
      resolve(true);
    });
  });
};

export const deleteFromCache = async (key) => {
  return new Promise((resolve, reject) => {
    client.del(key, (err) => {
      if (err) reject(err);
      resolve(true);
    });
  });
};

export const clearCache = async (prefix) => {
  return new Promise((resolve, reject) => {
    client.keys(`${prefix}:*`, (err, keys) => {
      if (err) reject(err);
      if (keys.length === 0) {
        resolve(true);
      } else {
        client.del(...keys, (err) => {
          if (err) reject(err);
          resolve(true);
        });
      }
    });
  });
};
