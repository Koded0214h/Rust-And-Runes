import { Component } from 'react'

export default class ModelErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    const name = this.props.name ?? 'unknown'
    console.info(
      `[Rust & Runes] Model "${name}" not found in /public/models/ — placeholder shown. Drop the GLB to replace it.`
    )
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null
    }
    return this.props.children
  }
}
