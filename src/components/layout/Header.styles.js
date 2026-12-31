import styled, { css } from 'styled-components'
import { Link, NavLink } from 'react-router-dom'

const desktop = '@media (min-width: 1200px)'
const green = ({ theme }) => theme.colors.green
const line = ({ theme }) => theme.colors.line

export const Bar = styled.header`
  position: sticky; top: 0; z-index: 10;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 10px clamp(16px, 3vw, 40px); background: #fff; border-bottom: 1px solid ${line};
`
export const Logo = styled.img` height: 40px; `
export const DesktopNav = styled.nav` display: none; ${desktop} { display: flex; gap: 2px; } `
export const Item = styled(NavLink)`
  display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 8px;
  &:hover, &.active { color: ${green}; background: ${({ theme }) => theme.colors.soft}; }
  header & { ${desktop} { padding: 8px; font-size: 0.85rem; svg { display: none; } } }
`
export const Actions = styled.div` display: none; ${desktop} { display: flex; gap: 10px; align-items: center; } `
export const DrawerActions = styled.div`
  display: flex; flex-direction: column; align-items: flex-start; gap: 16px;
  margin-top: 12px; padding-top: 16px; border-top: 1px solid ${line};
`
export const Languages = styled.div`
  display: flex; border: 1px solid ${line}; border-radius: 20px; overflow: hidden;
  button { border: 0; background: none; padding: 7px 14px; font-size: 0.8rem; }
  button[aria-pressed='true'] { background: ${green}; color: #fff; }
`
export const Login = styled(Link)` padding: 8px 18px; border-radius: 8px; font-size: 0.85rem; color: #fff; background: ${green}; `
const iconButton = css` display: grid; place-items: center; width: 40px; height: 40px; border: 0; background: none; font-size: 1.4rem; `
export const Toggle = styled.button` ${iconButton} ${desktop} { display: none; } `
export const Close = styled.button` ${iconButton} `
export const Overlay = styled.div`
  position: fixed; inset: 0; z-index: 20; background: rgba(10, 30, 18, 0.45);
  opacity: ${({ $open }) => ($open ? 1 : 0)}; pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity 0.25s; ${desktop} { display: none; }
`
export const Drawer = styled.nav`
  position: fixed; top: 0; bottom: 0; left: 0; z-index: 30; width: 80%; max-width: 340px;
  display: flex; flex-direction: column; padding: 16px; overflow-y: auto; background: #fff;
  > * { flex-shrink: 0; }
  transform: translateX(${({ $open }) => ($open ? '0' : '-100%')});
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: transform 0.25s, visibility 0.25s; ${desktop} { display: none; }
`
export const DrawerTop = styled.div` display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; `
export const Social = styled.div`
  margin-top: auto; padding-top: 24px;
  a { display: inline-block; font-size: 1.6rem; color: ${green}; margin: 6px 0 14px; }
  small { display: block; }
`