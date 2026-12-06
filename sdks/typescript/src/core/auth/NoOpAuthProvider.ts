// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { AuthProvider } from "./AuthProvider.js";
import type { AuthRequest } from "./AuthRequest.js";

export class NoOpAuthProvider implements AuthProvider {
    public getAuthRequest(): Promise<AuthRequest> {
        return Promise.resolve({ headers: {} });
    }
}
