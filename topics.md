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
