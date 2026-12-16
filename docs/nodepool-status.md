---
description: Check whether a Kaptain NodePool resolves its AWSNodeTemplate and distinguish reference resolution from template readiness.
---

# NodePool status

## Does a resolved reference mean the template is ready?

No. In Kaptain, `TemplateRefResolved=True` means the referenced AWSNodeTemplate
exists and is not being deleted. Its own `Ready` condition can still be
`False` or `Unknown`.

## Check both conditions

Use a cluster where Kaptain is running and a Kubernetes identity that can
read NodePools and AWSNodeTemplates. These commands use the names from the
[sample NodePool](https://github.com/kaptain-sh/kaptain/blob/main/config/samples/nodepool.yaml).
Substitute your resource names.

1. Inspect the NodePool. Find `spec.templateRef.name` and the
   `TemplateRefResolved` entry in `status.conditions`.

   ```sh
   kubectl get nodepools.kaptain.sh general-on-demand -o yaml
   ```

2. Use the template name from the previous step. Check the `Ready` entry in
   the template's `status.conditions`, including its reason and message.

   ```sh
   kubectl get awsnodetemplates.kaptain.sh aws-default -o yaml
   ```

If the template watch fails, Kaptain reports `TemplateRefResolved=Unknown`
until the watch recovers or a fresh list completes. See the
[controller status documentation](https://github.com/kaptain-sh/kaptain#status)
for retry behavior.
