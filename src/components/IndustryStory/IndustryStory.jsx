import StoryIntro from './StoryIntro';
import SpecExplorer from './SpecExplorer';
import './IndustryStory.css';

/**
 * Body for the four industry pages. All words come from the page that mounts
 * it; this component only stages them: sticky headline with a scroll-read lead,
 * then the specialisations as an interactive single-line diagram.
 */
export default function IndustryStory({ heading, paragraphs, listTitle, items }) {
  return (
    <>
      <StoryIntro heading={heading} paragraphs={paragraphs} />
      <SpecExplorer title={listTitle} items={items} />
    </>
  );
}
