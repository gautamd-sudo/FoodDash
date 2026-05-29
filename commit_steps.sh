#!/bin/bash
git init
git add package.json pnpm-workspace.yaml pnpm-lock.yaml turbo.json .npmrc .eslintrc.js .prettierrc package.json README.md .husky commitlint.config.js packages/config packages/types packages/shared packages/api-client || true
git commit -m "feat(monorepo): initial turborepo setup"

git add packages/ui || true
git commit -m "feat(ui): shared design system"

git add apps/customer-mobile || true
git commit -m "feat(customer): customer app shell"

git add apps/driver-mobile || true
git commit -m "feat(driver): driver app shell"

git add apps/restaurant-dashboard || true
git commit -m "feat(restaurant): dashboard shell"

git add apps/admin-dashboard || true
git commit -m "feat(admin): dashboard shell"

git add apps/api || true
git commit -m "feat(api): backend scaffold"

git add . || true
git commit -m "chore: formatting and miscellaneous files"
