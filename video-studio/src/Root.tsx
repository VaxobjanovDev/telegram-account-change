import React from 'react'
import { Composition } from 'remotion'
import { TelegramSwipeShowcase } from './TelegramSwipeShowcase'

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TelegramSwipeLight"
        component={TelegramSwipeShowcase}
        durationInFrames={900}
        fps={60}
        width={1920}
        height={1920}
        defaultProps={{
          dark: false,
        }}
      />
      <Composition
        id="TelegramSwipeDark"
        component={TelegramSwipeShowcase}
        durationInFrames={900}
        fps={60}
        width={1920}
        height={1920}
        defaultProps={{
          dark: true,
        }}
      />
    </>
  )
}
