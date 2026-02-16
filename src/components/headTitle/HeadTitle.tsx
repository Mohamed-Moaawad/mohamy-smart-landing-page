
type THeadTitle = {
  title: string;
  span?: string;
  desc?: string;
  position: 'center' | 'start';
}

const HeadTitle = ({ title, span, desc, position }: THeadTitle) => {
  return (
    <div className={`head-title text-${position}`}>
      <h3>{title} <span> {span} </span></h3>
      <p>{desc}</p>
    </div>
  )
}

export default HeadTitle