import React from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { WhoIsKior } from '../components/WhoIsKior';

const storyBlocks = [
  {
    num: '01',
    title: 'The Beginning',
    body: [
      "I didn't start making music because I already had everything figured out. I started because there were things I wanted to express and didn't always know how to say.",
      "Music became a way of putting those thoughts somewhere. A feeling could become a lyric. A memory could become a melody. Something I couldn't explain in a conversation could make sense inside a song.",
    ],
  },
  {
    num: '02',
    title: 'How It Started',
    body: [
      "It started small and realistic — writing ideas, trying melodies, experimenting with sounds, recording, learning, and making mistakes. Finishing some songs, abandoning others, and gradually getting better.",
      "There was no single magical moment where everything suddenly became professional. Every song taught me something. Some worked. Some didn't. Some eventually became the songs that made me want to continue.",
    ],
  },
  {
    num: '03',
    title: 'Making Music Without a Studio',
    callout: true,
    calloutHeadline: 'One Android phone + one laptop + the desire to keep making music.',
    body: [
      "I do NOT currently have a professional studio. I do NOT have a large recording setup or expensive equipment. I record vocals using an Android mobile phone and work on production through one laptop.",
      "I figure things out with whatever I currently have. Eventually, I want a proper setup and fewer technical limitations. But I don't want to wait for those things before making music.",
    ],
  },
  {
    num: '04',
    title: 'Becoming kior',
    body: [
      "kior isn't a separate fictional character. It's the creative space where my thoughts, feelings, experiences, and songs come together.",
      "Through kior, I can take something personal and turn it into something other people can listen to and relate to. The goal is for kior to eventually become a world built around the music and the stories behind it.",
    ],
  },
  {
    num: '05',
    title: 'Why I Make Music',
    body: [
      "Most of my songs start with a feeling — a memory, an experience, or simply an emotion I want to understand better.",
      "I don't want to tell listeners exactly what they have to feel. I want them to hear their own story inside the song. A song might mean one thing to me and something completely different to someone listening to it.",
    ],
  },
  {
    num: '06',
    title: 'What Comes Next',
    body: [
      "The story is unfolding through a four-EP journey: The Things We Don't Say, Say It Anyway, After Midnight, and Peace.",
      "This is where kior is right now. One artist. One Android phone. One laptop. And a lot more songs to make.",
    ],
  },
];

export function Story() {
  return (
    <PageTransition>
      <div className="page-content">
        <div className="wrap">

          {/* Header */}
          <motion.div
            className="story-header"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <p className="t-accent-label" style={{ marginBottom: '1.25rem' }}>Official Artist Story</p>
            <h1 className="story-mega-title">The Story</h1>
            <p className="story-intro-quote">
              "I started with what I had instead of waiting until I had everything."
            </p>
          </motion.div>

          </div>

          {/* Who Is kior — Identity Bio (full-bleed dark section) */}
          <WhoIsKior />

          <div className="wrap">

          {/* Story Sections */}
          {storyBlocks.map((block, i) => (
            <motion.div
              key={block.num}
              className="story-section"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              <div className="story-section-num">{block.num}</div>

              <div className="story-section-body">
                <h2 className="story-section-title">{block.title}</h2>

                {block.callout && (
                  <div className="story-callout">
                    <div className="story-callout-headline">{block.calloutHeadline}</div>
                    {block.body.map((p, pi) => (
                      <p key={pi} style={{ marginTop: pi > 0 ? '0.75rem' : 0 }}>{p}</p>
                    ))}
                  </div>
                )}

                {!block.callout && block.body.map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Sign-off */}
          <div style={{ textAlign: 'center', paddingTop: '4rem', paddingBottom: '6rem', borderTop: '1px solid var(--col-border)' }}>
            <p className="t-label" style={{ marginBottom: '1rem' }}>Official Artist Story · kior</p>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--col-ink)' }}>kior</p>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}

export default Story;
