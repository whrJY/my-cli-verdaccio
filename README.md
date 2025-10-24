# @yiding/my-cli-tool

A simple and powerful CLI tool for project scaffolding.

## Features

- Interactive project initialization
- Template-based file creation
- Colorful terminal output with Lolcat and Chalk
- Loading animations with Ora
- ASCII art banners with Figlet
- User-friendly prompts with Inquirer

## Installation

### From Private Registry (Verdaccio)

```bash
npm install -g @yiding/my-cli-tool --registry http://localhost:4873
```

### From NPM (if published)

```bash
npm install -g @yiding/my-cli-tool
```

## Usage

### Initialize a new project

```bash
# Basic initialization
mycli init

# Initialize with options
mycli init --name my-project --template react
```

### Create a new file

```bash
# Create a basic file
mycli create myfile

# Create a component with type
mycli create mycomponent --type jsx
```

## Commands

| Command | Description |
|---------|-------------|
| `mycli init` | Initialize a new project interactively |
| `mycli create <filename>` | Create a new file with optional type |
| `mycli transform-to-matrix3d <transform>` | Convert CSS transform function to matrix3d |
| `mycli -u <url> -n <name> -p <path>` | Generate TypeScript types from API JSON response |
| `mycli --version` | Display the current version |
| `mycli --help` | Show help information |

## Requirements

- Node.js >= 14.0.0

## Dependencies

This tool uses the following libraries:
- **commander** - Command-line interface framework
- **inquirer** - Interactive command-line prompts
- **chalk** - Terminal string styling
- **figlet** - ASCII art text generator
- **ora** - Elegant terminal spinner
- **lolcatjs** - Rainbow-colored output
- **shelljs** - Unix shell commands

## Development

### Setup Verdaccio (Private Registry)

```bash
# Install Verdaccio globally
npm install -g verdaccio

# Start Verdaccio server
verdaccio  # Runs on http://localhost:4873
```

### Publish to Private Registry

```bash
# Add user to registry
npm adduser --registry http://localhost:4873

# Set registry (optional)
echo "registry=http://localhost:4873" > .npmrc

# Publish package
npm publish --registry http://localhost:4873
```

### Local Development

```bash
# Install dependencies
npm install

# Link for local testing
npm link

# Test the CLI
mycli --help
```

## Author

whr666

## License

MIT
