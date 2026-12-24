# Proposal

## Why

The site has no working tool yet. The first one should be useful, show what the site can do, and be easy to show to someone on a phone. Dividing a network into subnets fits: it is a common task when designing infrastructure, it is easier to understand as a picture, and it needs touching, not pasting.

## What Changes

- New tool "Split a network" at `/subnets/`: a map of an IPv4 network where the area of each block is its number of addresses.
- Select a block to split it in two, merge it back or give it a name. Blocks without a name are free space.
- Sizes and usable addresses follow the AWS rules by default. They can be turned off.
- A list with every subnet, which can be copied.
- It opens with an example, so there is something to touch from the start.
- The tool is the first in the list of tools, and the first one available.

**Out of scope:** IPv6, networks from other clouds, exporting to CloudFormation or Terraform, saving or sharing a plan, splitting into more than two parts at once.

## Capabilities

### New Capabilities

- `subnets`: divide an IPv4 network into subnets on a map

### Modified Capabilities

None. The shared behavior of `tool-controls` and `tool-directory` already covers copying, touch screens and the list of tools.

## Impact

- `apps/web`: logic, interface and page of the tool, and its entry in the list
- No new dependencies and no infrastructure changes
