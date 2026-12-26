# NEXUS Academy source

This branch contains the [full course](apps/academy/README.md), including the build inputs for all 40 lessons and the student launchers. From the repository root, run:

```sh
cd apps/academy
python3.12 build.py
node --test tests/*.test.mjs
python3.12 tests/verify_build.py
```

The build writes `apps/academy/dist`. The public course is hosted at https://nexus-build-academy.vercel.app.

---

# NEXUS Academy Windows download verification

This repository contains only the public student-launcher test scripts. GitHub Actions downloads the publicly published Academy starter, checks its SHA256, and tests it on a real Windows runner with Python 3.12 and Flutter 3.32.8. No production credentials or student database is included.
