import AccordionItem from './AccordionItem';

type AccordionProps = {
  title: string;
  content: string;
};

export default function Accordion({ title, content }: AccordionProps) {
  return (
    <div>
      <AccordionItem title={title} content={content} />
    </div>
  );
}
