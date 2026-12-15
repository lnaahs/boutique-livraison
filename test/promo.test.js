import { describe, it, expect } from 'vitest'
import { appliquerCodePromo } from '../src/promo.js'

describe('appliquerCodePromo', () => {
  it('retire 10 % avec BIENVENUE10', () => {
    expect(appliquerCodePromo(50, 'BIENVENUE10')).toBe(45)
  })

  it('retire 5 € avec MOINS5', () => {
    expect(appliquerCodePromo(50, 'MOINS5')).toBe(45)
  })

  it('ne descend jamais sous 0 € avec MOINS5', () => {
    expect(appliquerCodePromo(3, 'MOINS5')).toBe(0)
  })

  it('refuse un code inconnu', () => {
    expect(() => appliquerCodePromo(50, 'FAUX')).toThrow('Code promo invalide')
  })

  it('refuse un montant négatif', () => {
    expect(() => appliquerCodePromo(-10, 'MOINS5')).toThrow('Montant invalide')
  })

  it('refuse un montant non numérique', () => {
    expect(() => appliquerCodePromo('abc', 'MOINS5')).toThrow('Montant invalide')
  })
})
