# node-tsx-build-check-test

Test repo for the Node SCA fix's offline build check (type check and build).

| Package | Version | Expected fix result |
|---|---|---|
| lodash | 4.17.20 | build check passes |
| marked | 0.3.19, with @types/marked 0.7 | build fails after the upgrade to 4.x |
| axios | 0.27.2 | type check fails if the fix moves to 1.x |
