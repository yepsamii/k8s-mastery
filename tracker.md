# K8s Mastery Tracker

Legend: [x] taught + manifests updated, [~] taught, manifests pending, [ ] not yet

## Classes

| # | Topic | Taught | Manifests updated |
|---|-------|--------|-------------------|
| 1 | Intro + architecture + components | [x] | n/a |
| 2 | Controllers (workload + infra) | [ ] | [ ] |
| 3 | ConfigMap + Secrets | [ ] | [ ] |
| 4 | Resources (requests/limits) | [ ] | [ ] |
| 5 | Storage (PV/PVC/StatefulSet) | [ ] | [ ] |
| 6 | Networking (Service/Ingress) | [ ] | [ ] |

## Current manifest state (naive)

- `gitops/frontend`, `backend`, `postgres`: Deployment + Service each, default namespace
- Plain env values (no ConfigMap/Secret), no resources, no volume, no Ingress
- Probes kept on frontend/backend/postgres
- `gitops/examples/`: pod, replicaset, daemonset, job, cronjob demos
- kind cluster: 1 control-plane + 2 workers

## Pending upgrades per class

- **3 ConfigMap/Secrets**: move DB env into Secret (+ ConfigMap for DB_HOST/DB_NAME)
- **4 Resources**: add requests/limits to all containers
- **5 Storage**: PVC for postgres; convert to StatefulSet + headless Service
- **6 Networking**: Ingress + namespace `todo` + kind extraPortMappings 80

## Notes
