import { JwtPayload } from "../global";

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
