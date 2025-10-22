/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
"use client";

import React, { useEffect, useState } from "react";

interface RateLimitInfo {
  limit: number;
  remaining: number;
  resetAt: string;
}

export default function RateLimitIndicator() {
  const [rateLimitInfo, setRateLimitInfo] = useState<RateLimitInfo | null>(
    null
  );

  useEffect(() => {
    // Check rate limit on mount
    checkRateLimit();
  }, []);

  const checkRateLimit = async () => {
    try {
      const response = await fetch("/api/auth/session");
      if (response.ok) {
        // You can extend the session endpoint to include rate limit info
        // For now, we'll just show it after a video generation
      }
    } catch (error) {
      console.error("Failed to check rate limit:", error);
    }
  };

  if (!rateLimitInfo) {
    return null;
  }

  const resetTime = new Date(rateLimitInfo.resetAt).toLocaleTimeString();
  const percentage = (rateLimitInfo.remaining / rateLimitInfo.limit) * 100;

  return (
    <div className="fixed top-4 right-4 bg-gray-800/90 border border-gray-700 rounded-lg p-4 shadow-lg max-w-xs">
      <h3 className="text-sm font-semibold text-gray-200 mb-2">
        Rate Limit Status
      </h3>
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Remaining:</span>
          <span className="font-mono text-gray-200">
            {rateLimitInfo.remaining}/{rateLimitInfo.limit}
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${
              percentage > 50
                ? "bg-green-500"
                : percentage > 20
                ? "bg-yellow-500"
                : "bg-red-500"
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-xs text-gray-400">Resets at {resetTime}</p>
      </div>
    </div>
  );
}
