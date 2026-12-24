# subnets Specification

## Purpose

Lets a person divide an IPv4 network into subnets by touching a map, and see at each moment how many addresses each part has.

## ADDED Requirements

### Requirement: Network to divide

The tool SHALL accept an IPv4 network in CIDR notation, ignoring surrounding spaces, and explain what is wrong with any other text. While the text is not valid, the last valid plan SHALL stay on screen.

#### Scenario: First visit

- **WHEN** a visitor opens `/subnets/`
- **THEN** the network is `10.0.0.0/16`, already divided into an example with three private subnets, three public ones and a free block

#### Scenario: Not the start of a network

- **WHEN** the visitor writes `10.0.0.5/16`
- **THEN** the message is "A /16 network cannot start at 10.0.0.5." and a button offers `10.0.0.0/16`

#### Scenario: Missing size

- **WHEN** the visitor writes `10.0.0.0`
- **THEN** the message is "The size is missing." and a button offers `10.0.0.0/16`

#### Scenario: Number out of range

- **WHEN** the visitor writes `10.0.256.0/24`
- **THEN** the message is "“256” is not a number from 0 to 255."

#### Scenario: Ambiguous number

- **WHEN** the visitor writes `10.010.0.0/16`, which some programs read as octal
- **THEN** the message says that "010" is not valid

#### Scenario: Something else

- **WHEN** the field is empty, or contains `red ñ` or `2001:db8::/32`
- **THEN** the message is "Write an IPv4 network, such as 10.0.0.0/16."

#### Scenario: Another network with the same plan

- **WHEN** the example is on screen and the visitor writes `172.31.0.0/16`
- **THEN** the division and the names stay, and `private-b` becomes `172.31.64.0/18`

#### Scenario: Network too small for the plan

- **WHEN** the example, which has four levels, is on screen and the visitor writes `10.0.0.0/30`
- **THEN** the message is "This plan needs a network of /28 or larger."

### Requirement: Map

The tool SHALL draw the network as a map where the area of each block is proportional to its number of addresses. Each block SHALL show as much of its name and network as fits.

#### Scenario: Proportions

- **WHEN** the map shows a /18 and a /20
- **THEN** the /18 takes four times the area of the /20

#### Scenario: Selecting a block

- **WHEN** the visitor touches the block `10.0.240.0/20`
- **THEN** it is marked as selected, and its network, its range `10.0.240.0 – 10.0.255.255` and its usable addresses are shown

#### Scenario: Used and free

- **WHEN** a block has no name
- **THEN** it is shown as "free", and the difference with the used ones does not depend only on color

### Requirement: Split and merge

The tool SHALL split the selected block into two equal halves and merge it back with its other half. Every change SHALL be possible to undo.

#### Scenario: Split

- **WHEN** `10.0.0.0/18`, named "private-a", is selected and the visitor selects "Split in two"
- **THEN** it becomes `10.0.0.0/19`, which keeps the name and is selected, and `10.0.32.0/19`, which is free

#### Scenario: Merge

- **WHEN** `10.0.32.0/19` is selected and the visitor selects "Merge"
- **THEN** both halves become `10.0.0.0/18` with the name "private-a"

#### Scenario: The other half is divided

- **WHEN** the other half of the selected block has its own divisions and the visitor selects "Merge"
- **THEN** everything inside the larger block becomes one, with the name of its first used subnet

#### Scenario: Nothing to merge

- **WHEN** the whole network is a single block
- **THEN** "Merge" is disabled

#### Scenario: Smallest block

- **WHEN** a /32 is selected, or there are already 256 subnets
- **THEN** "Split in two" is disabled

#### Scenario: Undo

- **WHEN** the visitor merges by mistake and selects "Undo"
- **THEN** the divisions and names are back

### Requirement: Names

The visitor SHALL be able to name each block. A block without a name is free.

#### Scenario: Naming a block

- **WHEN** the visitor writes `base de datos ñ` in the name of a free /20 of a /16
- **THEN** the map and the list show it, and the percentage in use grows by 6.25 points before rounding

#### Scenario: Markup in a name

- **WHEN** the visitor writes `<b>db</b>`
- **THEN** it is shown exactly like that, as text

#### Scenario: Only spaces

- **WHEN** the name contains only spaces
- **THEN** the block is free

### Requirement: Usable addresses

The tool SHALL show the usable addresses of each subnet, by default with the rules of AWS: five reserved addresses, and sizes from /16 to /28.

#### Scenario: AWS rules

- **WHEN** the AWS rules are on and a /24 is selected
- **THEN** it shows 251 usable addresses, 5 reserved by AWS

#### Scenario: Size that AWS does not allow

- **WHEN** the AWS rules are on and a /29 is selected
- **THEN** it says "AWS only allows sizes from /16 to /28."

#### Scenario: General rules

- **WHEN** the AWS rules are off
- **THEN** a /24 has 254 usable addresses, a /31 has 2 and a /32 has 1

### Requirement: List of subnets

The tool SHALL list the subnets in address order with their network, name and usable addresses, and allow copying the list as text.

#### Scenario: Copying

- **WHEN** the example is on screen and the visitor selects "Copy list"
- **THEN** the clipboard has one line per subnet, with its network and its name separated by a tab, and the first one is `10.0.0.0/18` and `private-a`

#### Scenario: Selecting from the list

- **WHEN** the visitor selects a subnet in the list
- **THEN** the same block is selected on the map

### Requirement: Keyboard and screen reader

The tool SHALL be usable with the keyboard alone, and SHALL not depend on seeing the map.

#### Scenario: Splitting without a mouse

- **WHEN** the visitor reaches a block with Tab, presses Enter and then activates "Split in two"
- **THEN** the block is divided and the focus is not lost

#### Scenario: Block with a screen reader

- **WHEN** a screen reader reaches a block
- **THEN** it reads its network, its name or "free", and whether it is selected

### Requirement: The plan stays in the browser

The tool SHALL NOT store the plan, put it in the address of the page or send it anywhere.

#### Scenario: Reloading

- **WHEN** the visitor reloads the page
- **THEN** the example is shown again
