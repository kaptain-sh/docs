---
description: Learn what Kaptain does, how NodePools reference AWS node templates, and where to start with the Kubernetes node autoscaler.
---

# What is Kaptain?

[Kaptain](https://github.com/kaptain-sh/kaptain) is an open source Kubernetes
node autoscaler written in Rust. It is in early development. The guides here
describe the controllers on the development branch.

## How the resources fit together

A **NodePool** describes node requirements and names a template in
`spec.templateRef`. An **AWSNodeTemplate** describes the AWS settings for
those nodes. Its controller resolves subnet and security group selectors.

The NodePool controller tracks whether the referenced template exists.
The template reports its own readiness separately.

## Start here

- [Getting started](./getting-started.md) walks through running the CLI locally without an AWS account or Kubernetes cluster.
- [NodePool status](./nodepool-status.md) explains how to check a template reference in a cluster where Kaptain is already running.
