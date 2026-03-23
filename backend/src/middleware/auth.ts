import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export class Authentication {
  authenticate(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers["authorization"];
    if (authHeader) {
      const token: string = String(authHeader.split(" ")[1]);

      if (token === null) {
        return res.status(401).json({ message: "Unauthorized to access" });
      }

      const secret = String(process.env.ACCESS_TOKEN_SECRET);

      jwt.verify(token, secret, (err, user) => {
        if (err) {
          return res.status(403).json({ message: "Invalid Token" });
        }
        (req as any).user = user;
        next();
      });
    } else {
      res.status(400).json({ message: "Token required" });
    }
  }
}
