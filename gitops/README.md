# gitops

Naive manifests, grown class by class (see `../tracker.md`). Run from repo root (`k8s mastery/`).

```bash
# 1. cluster (1 control-plane + 2 workers)
kind create cluster --config gitops/kind-config.yaml

# 2. build + load images
docker build -t todo-backend:0.1.0  application/backend
docker build -t todo-frontend:0.1.0 application/frontend
kind load docker-image todo-backend:0.1.0 todo-frontend:0.1.0 --name todo

# 3. deploy app
kubectl apply -R -f gitops/postgres -f gitops/backend -f gitops/frontend

# 4. open app (no ingress yet)
kubectl port-forward svc/frontend 8080:80
# backend: kubectl port-forward svc/backend 3000:3000

# class demos
kubectl apply -f gitops/examples/pod.yaml
```
