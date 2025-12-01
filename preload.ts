// preload.ts
import { bootstrap } from "global-agent";

// 让 global-agent 挂钩到 http/https
bootstrap();

// 这里不用手动读 env，global-agent 会自己读
// GLOBAL_AGENT_HTTP_PROXY / GLOBAL_AGENT_HTTPS_PROXY / GLOBAL_AGENT_NO_PROXY
