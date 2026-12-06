// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import * as logger from "./logger.js";

export namespace logging {
    /**
     * Configuration for logger instances.
     */
    export type LogConfig = logger.LogConfig;
    export type LogLevel = logger.LogLevel;
    export const LogLevel: typeof logger.LogLevel = logger.LogLevel;
    export type ILogger = logger.ILogger;
    /**
     * Console logger implementation that outputs to the console.
     */
    export type ConsoleLogger = logger.ConsoleLogger;
    /**
     * Console logger implementation that outputs to the console.
     */
    export const ConsoleLogger: typeof logger.ConsoleLogger = logger.ConsoleLogger;
}
