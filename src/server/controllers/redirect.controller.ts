import { Request, Response } from "express";

/**
 * Controller to handle redirection and application status logic.
 */
export class RedirectController {
  /**
   * Redirects the client directly to the target URL with a 301 (Permanent Redirect).
   * This is the highest-performance redirect method, minimizing latency.
   */
  public static redirect(req: Request, res: Response): void {
    res.redirect(301, "https://www.siteutil.com.br/app");
  }

  /**
   * Returns metadata about the redirection service in JSON format.
   * Useful for health check or api verification.
   */
  public static getStatus(req: Request, res: Response): void {
    res.json({
      status: "active",
      target: "https://www.siteutil.com.br/app",
      timestamp: new Date().toISOString(),
      message: "Redirection service is running with high performance under Node.js"
    });
  }
}
