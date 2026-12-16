---
description: Build Kaptain from source and check the CLI version locally with Rust and Cargo.
---

# Getting started

Run Kaptain's version command from a local source checkout. This check builds
the binary without starting controllers or connecting to AWS or Kubernetes.

## Get the source

Install Git and [Rust with rustup](https://rustup.rs/). Clone the Kaptain
application repository in a directory outside the documentation checkout.

```sh
git clone https://github.com/kaptain-sh/kaptain.git
cd kaptain
```

## Check the binary

```sh
cargo run --locked --jobs 1 -p kaptain -- --version
```

The command prints `kaptain` followed by the version of your checkout.
The first run downloads dependencies and compiles the binary.

## Next steps

- Review the [controller prerequisites](https://github.com/kaptain-sh/kaptain#getting-started) before connecting to a cluster.
- If Kaptain is already running, [check NodePool status](./nodepool-status.md).
