# Episodes

## Season 1: Basics
18. Reverse proxy: the receptionist
19. Git: save points for code
20. Branch, merge, pull request: working without breaking things

## Season 2: Cloud
21. IaaS, PaaS, SaaS: the pizza example
22. Public, private, hybrid cloud: hotel, house, both
23. Regions and Availability Zones: why one data centre isn't enough
24. Shared responsibility: who secures what
25. Virtual machine (EC2): one computer split into many
26. Object storage (S3): unlimited storage for files
27. Block vs file vs object storage: which one when
28. VPC: your private plot in the cloud
29. Public vs private subnet: shop front vs back office
30. NAT gateway: going out without letting anyone in
31. Security groups: who may enter your server
32. IAM: the office ID card
33. Auto scaling: more counters when the queue grows
34. Vertical vs horizontal scaling: bigger truck vs more trucks
35. CDN: why videos load fast everywhere
36. SQL vs NoSQL: fixed table vs flexible folder
37. Managed databases (RDS): let the provider handle backups
38. Serverless (Lambda): pay only when code runs
39. AWS vs Azure vs GCP: same ideas, different names
40. Cloud bill shock: set this alert first

## Season 3: DevOps tools
41. CI/CD: the software assembly line
42. Continuous delivery vs deployment: one approval apart
43. Pipeline stages: from commit to production
44. GitHub Actions: your first pipeline
45. Jenkins: the veteran automation server
46. Artifacts: build once, deploy everywhere
47. "Works on my machine": the problem containers solve
48. Container vs VM: apartment vs house
49. Docker image vs container: recipe vs dish
50. Dockerfile: five lines explained
51. Docker volumes: where your data survives
52. Docker Compose: many containers, one command
53. Multi-stage builds: shrink your image
54. Infrastructure as Code: servers written as code
55. Terraform: `init`, `plan`, `apply`
56. Terraform state: the file you must protect
57. Drift: when reality stops matching the code
58. Ansible: configure 100 servers at once
59. Idempotency: run it twice, same result
60. Prometheus and Grafana: a health check for your app

## Season 4: Kubernetes and architecture
61. Why Kubernetes? A manager for containers
62. Kubernetes architecture: brain and workers
63. Pod: the smallest unit
64. Deployment: always keep three copies running
65. Service: a fixed address for changing pods
66. Ingress: the main gate
67. ConfigMap vs Secret: settings vs passwords
68. Liveness vs readiness probes: alive vs ready to work
69. Requests and limits: stop one app eating everything
70. HPA: automatic pod scaling
71. StatefulSet: when identity matters
72. Helm: an app store for Kubernetes
73. CrashLoopBackOff: how to debug it
74. Rolling deployment: replace instances gradually
75. Blue-green deployment: switch traffic instantly
76. Canary release: test on 5% of users
77. Monolith vs microservices: one big shop vs a mall
78. Message queue: the restaurant order slip
79. Caching with Redis: keep the answer nearby
80. CAP theorem: the choice when a network splits

## Season 5: Advanced
81. DevSecOps: security from day one
82. Least privilege: only the keys you need
83. Secrets management: never put passwords in Git
84. SAST vs DAST: scan the code vs attack the app
85. Zero trust: verify everyone, every time
86. GitOps: Git controls production
87. Argo CD: automatic cluster sync
88. SRE: how it relates to DevOps
89. SLI, SLO, SLA: measure, target, promise
90. Error budget: how much failure is allowed
91. Monitoring vs observability: what broke vs why
92. Logs, metrics, traces: the three clues
93. Service mesh: traffic control between services
94. Chaos engineering: breaking things on purpose
95. RTO vs RPO: time lost vs data lost
96. Disaster recovery: four options by cost
97. Circuit breaker: stop one failure spreading
98. FinOps: cut the cloud bill
99. Platform engineering: self-service for developers
100. DevOps roadmap: the whole series in 60 seconds

## Season 6: Cloud architecture at scale
101. Well-Architected Framework: the checklist for judging any cloud design
102. Three-tier architecture: web, app and database across multiple zones
103. Landing zone: the foundation to build before the first workload
104. Multi-account strategy: limit the damage when one account fails
105. Hub-and-spoke network: one central hub instead of a mess of connections
106. Transit Gateway vs VPC peering: airport hub vs direct flights
107. PrivateLink: reach a service without using the public internet
108. Hybrid connectivity: VPN vs Direct Connect
109. Multi-region active-passive: a standby region ready to take over
110. Multi-region active-active: every region serves users, and data conflicts get hard
111. Global traffic routing: latency DNS vs anycast
112. Cell-based architecture: split users into cells so one failure stays small
113. Shuffle sharding: why one bad customer doesn't hurt everyone
114. Static stability: keep working even when the control plane is down
115. Multi-cloud architecture: when it helps and when it only adds cost

## Season 7: Distributed systems
116. PACELC theorem: what CAP doesn't tell you
117. Strong vs eventual consistency: bank balance vs like count
118. Consensus and Raft: how servers elect a leader
119. Quorum: why clusters use odd numbers of nodes
120. Split brain: two leaders, one disaster
121. Consistent hashing: add a server without moving all the data
122. Database sharding: choosing a key that avoids hot spots
123. Replication: synchronous safety vs asynchronous speed
124. Replication lag: why your update "disappears"
125. Distributed locks: why they need fencing tokens
126. Idempotency keys: never charge a customer twice
127. Delivery guarantees: at-most-once, at-least-once, "exactly-once"
128. Backpressure: telling a fast producer to slow down
129. Thundering herd: when every client retries together
130. Tail latency: why p99 matters more than the average

## Season 8: Microservices and event patterns
131. Domain-driven design: where to split your services
132. Strangler fig pattern: replace a monolith piece by piece
133. Database per service: freedom, with a consistency cost
134. Saga pattern: transactions across many services
135. Orchestration vs choreography: conductor vs dancers
136. CQRS: separate models for reads and writes
137. Event sourcing: store every change, not just the result
138. Transactional outbox: save data and publish events reliably
139. Change data capture: turn database changes into a stream
140. Kafka internals: partitions, offsets and consumer groups
141. Dead letter queue: where failed messages go
142. Bulkhead pattern: ship compartments for software
143. Backend for frontend: a separate API for mobile and web
144. Sidecar pattern: a helper container beside your app
145. gRPC vs REST vs GraphQL: choosing an API style

## Season 9: Kubernetes internals
146. What happens after `kubectl apply`: the full journey
147. etcd: the cluster's memory, and why to back it up
148. Reconciliation loop: desired state vs actual state
149. Scheduler internals: filter nodes, then score them
150. Affinity, taints and tolerations: control where pods land
151. Topology spread constraints: survive a zone failure
152. Pod Disruption Budget: safe node maintenance
153. QoS classes: which pod gets evicted first
154. CNI: how pods get their IPs
155. kube-proxy vs eBPF: two ways to route service traffic
156. CRDs and operators: teach Kubernetes new skills
157. Admission controllers: the gate before anything is saved
158. HPA vs VPA vs KEDA: more pods, bigger pods, event-driven pods
159. Cluster Autoscaler vs Karpenter: two ways to add nodes
160. Gateway API: the successor to Ingress
161. Multi-tenancy: namespaces vs virtual clusters vs separate clusters
162. Multi-cluster architecture: fleet management and failover
163. Zero-downtime cluster upgrade: the correct order

## Season 10: Delivery and platform
164. Trunk-based development vs GitFlow: which suits fast teams
165. Monorepo CI: build only what changed
166. Progressive delivery: metrics decide whether to roll back
167. Zero-downtime database migration: expand, migrate, contract
168. GitOps at scale: app-of-apps and ApplicationSets
169. Environment promotion: dev to production without copy-paste
170. Terraform at scale: splitting state to reduce risk
171. Crossplane: manage cloud resources from Kubernetes
172. Immutable infrastructure: replace servers, never patch them
173. Ephemeral environments: a temporary environment for each pull request
174. Internal developer platform: its layers explained
175. Golden paths: make the right way the easy way

## Season 11: Security architecture
176. Zero trust architecture: identity replaces the network perimeter
177. OIDC in CI/CD: deploy with no stored cloud keys
178. Workload identity: pods that need no passwords
179. mTLS: both sides prove who they are
180. Envelope encryption: a key that protects another key
181. Dynamic secrets: passwords that expire by themselves
182. Supply chain security: SBOMs, signing and SLSA
183. Policy as code: block bad configuration automatically
184. Defence in depth: WAF to database, layer by layer
185. Threat modelling with STRIDE: find risks before building
186. Runtime security: detect a compromised container
187. Ransomware-ready backups: immutable and isolated copies

## Season 12: Reliability, data, AI and cost
188. Burn-rate alerts: alert on user impact, not CPU
189. Distributed tracing design: head vs tail sampling
190. High cardinality: the label that kills Prometheus
191. Load shedding: drop some requests to save the rest
192. Cascading failure: how one slow service takes down everything
193. Lakehouse architecture: data lake plus data warehouse
194. Batch vs stream processing: daily report vs live dashboard
195. RAG architecture: connect an LLM to your own data
196. GPU workloads on Kubernetes: scheduling and sharing expensive chips
197. LLM serving: batching, caching and autoscaling
198. FinOps architecture: the hidden cost of cross-zone traffic
199. Design a video streaming platform: upload, encode, CDN, play
200. Design a UPI-style payment system: idempotency, ledger and reconciliation

## Season 13: Linux and server issues
201. Disk 100% full: find it with `df -h` and `du -xsh /*` → clear old logs, set up logrotate
202. Disk full but no big files: a deleted file is still held open → `lsof +L1`, restart that process
203. "No space left" with free space: inodes are used up → `df -i`, remove the millions of tiny files
204. CPU at 100%: `top`, then `pidstat` → find the process, check recent deploys, then fix or scale
205. High load, low CPU: processes are waiting on disk → check `iostat -x` and `vmstat`
206. OOM killer: Linux killed your app → confirm with `dmesg -T`, fix the leak or resize
207. Too many open files: check `ulimit -n` → fix leaked connections, raise `LimitNOFILE`
208. Zombie processes: the parent never collected its children → fix or restart the parent
209. SSH "Permission denied (publickey)": check user, key and file permissions → `ssh -v`
210. Locked out of a cloud VM: use Session Manager or the serial console, or attach its disk to another VM
211. Service won't start: `systemctl status`, then `journalctl -u name -xe`
212. Port already in use: `ss -ltnp` → stop the old process or change the port
213. Cron job didn't run: cron has a minimal PATH → use full paths and log the output
214. Server clock is wrong: breaks tokens and TLS → check `chronyc tracking`
215. Server won't boot after an fstab edit: fix it from rescue mode → use `nofail` for extra disks

## Season 14: Network and web issues
216. 502 Bad Gateway: the proxy got a bad or no response → check the app is up and the port is right
217. 503 Service Unavailable: often no healthy backends → check the health checks
218. 504 Gateway Timeout: the backend is too slow → find the slow query or call before raising timeouts
219. Connection refused vs timed out: nothing listening vs packets dropped, often by a firewall
220. DNS change not visible: old answers are cached → lower the TTL before the change, verify with `dig`
221. Expired TLS certificate: renew it → automate renewal and alert 30 days ahead
222. Works in browser, fails in curl: the intermediate certificate is missing → serve the full chain
223. CORS error: a browser rule → allow the exact origin on the server
224. Too many redirects: proxy and app disagree about HTTPS → check `X-Forwarded-Proto`
225. Random 502s behind a load balancer: the app closes idle connections first → set its keep-alive longer than the load balancer's
226. Ephemeral port exhaustion: too many new connections → reuse them with pooling
227. Small requests work, large ones hang: MTU mismatch → test with `ping -M do -s`
228. 413 Payload Too Large: raise `client_max_body_size` in Nginx
229. 429 Too Many Requests: honour `Retry-After`, cache responses, request a higher quota
230. Using `tcpdump`: prove whether the packet arrived

## Season 15: Docker and Kubernetes issues
231. Container exits immediately: its main process ended → check `docker logs` and the CMD
232. Exit codes 1, 137, 143: app error, SIGKILL (often memory), SIGTERM
233. App ignores shutdown: PID 1 isn't getting signals → use exec-form CMD or an init
234. "exec format error": ARM image on an x86 server → build multi-architecture images
235. Docker filled the disk: `docker system df` → prune carefully, limit log size
236. ImagePullBackOff: wrong tag, missing credentials or registry limits → `kubectl describe pod`
237. Pod stuck in Pending: no resources, a taint or an unbound volume → read the events
238. OOMKilled pod: compare usage with the limit → fix the leak or raise the limit
239. CPU throttling: slow app, normal-looking CPU → check throttling metrics, adjust limits
240. CreateContainerConfigError: usually a missing ConfigMap, Secret or key
241. Service has no endpoints: its selector doesn't match the pod labels, or the pods aren't ready
242. Pod stuck in Terminating: check finalizers and the node → force-delete only as a last resort
243. Namespace stuck in Terminating: leftover resources or a broken API service → find and fix it
244. Node NotReady: check kubelet, disk, memory and network
245. Evicted pods: the node ran low on disk or memory → set requests and clean up
246. DNS slow inside pods: `ndots:5` causes extra lookups → use full names, NodeLocal DNSCache
247. Volume Multi-Attach error: the disk is still attached to the old node → confirm that node is really down
248. ConfigMap changed, app didn't: environment variables load only at start → `kubectl rollout restart`
249. Errors during every deploy: traffic reaches closing pods → add a `preStop` delay and graceful shutdown
250. `kubectl debug`: troubleshoot a container that has no shell

## Season 16: CI/CD, Terraform and cloud issues
251. Pipeline suddenly fails: compare with the last green run → pin your versions
252. Flaky tests: track them, fix the timing or shared data, don't just rerun
253. Slow pipeline: cache dependencies, run jobs in parallel
254. Secret pushed to Git: revoke it first, then clean the history
255. Secret printed in CI logs: rotate it, delete the logs, mask the value
256. Bad release in production: roll back first, investigate later
257. Terraform state lock stuck: confirm nobody is running it → `force-unlock`
258. Terraform wants to destroy your database: read the plan → use `prevent_destroy` and `moved` blocks
259. Resource created by hand: bring it in with an `import` block
260. Terraform dependency cycle: two resources need each other → split out the link between them
261. AWS AccessDenied: check the identity with `aws sts get-caller-identity`, then every policy layer
262. S3 403 error: check IAM, bucket policy, Block Public Access and KMS permissions
263. EC2 can't reach the internet: check route, public IP or NAT, security group, NACL
264. EC2 status check failed: system check is AWS's side, instance check is usually yours
265. Lambda timeout: check downstream calls and VPC routing before raising the limit
266. Lambda cold start: smaller package, or provisioned concurrency
267. Service quota reached: scaling silently stops → monitor quotas, ask for increases early
268. Subnet ran out of IPs: add subnets or a secondary CIDR → plan larger ranges

## Season 17: Database and on-call issues
269. Too many database connections: use a pooler such as PgBouncer
270. Slow query: read `EXPLAIN ANALYZE` → add the right index
271. Deadlocks: lock rows in the same order, retry the failed transaction
272. A migration locked the table: set `lock_timeout`, build indexes concurrently
273. Table deleted by mistake: stop writes → point-in-time restore to a new database
274. Backup that won't restore: test restores on a schedule
275. Redis out of memory: set TTLs and an eviction policy
276. Kafka consumer lag: speed up processing, add consumers up to the partition count
277. First 15 minutes of an outage: assess impact, check recent changes, mitigate, communicate
278. Severity levels: SEV1 vs SEV3, and who gets woken up
279. Alert fatigue: delete every alert that needs no action
280. "The site is slow": check client, network, app, then database

## Season 18: New and important concepts
281. Ingress-NGINX retirement: maintenance ended in 2026 → plan your migration
282. Shorter TLS certificates: maximum life is falling in steps to 47 days by 2029
283. In-place pod resize: change CPU and memory without recreating the pod
284. Native sidecars: Kubernetes finally controls their start and stop order
285. Dynamic Resource Allocation: a better way to request GPUs
286. Ambient mesh: Istio without a sidecar in every pod
287. ValidatingAdmissionPolicy: cluster rules in CEL, with no webhook
288. EKS Pod Identity: simpler AWS access for pods
289. Terraform S3 native locking: no DynamoDB table needed
290. Terraform ephemeral values: keep secrets out of state
291. OpenTofu vs Terraform: the fork, the licence and the differences
292. OCI artifacts: registries that store more than images
293. Distroless images: no shell, smaller attack surface
294. Continuous profiling: see which function burns CPU in production
295. OpenTelemetry Collector: one pipeline for all telemetry
296. WebAssembly on the server: tiny, fast-starting workloads
297. MCP: a standard way to connect AI agents to tools
298. AI agents in operations: start read-only, require approval for changes
299. LLM observability: track tokens, cost, latency and quality
300. GreenOps: measure and cut cloud carbon
