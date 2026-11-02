#!/bin/sh
# Demo deploy step: prints what it would do. AnyCompany has no real production in this demo.
echo "Would deploy payments-api $(git rev-parse --short HEAD) to production"
