
export default function Gallery({images}){return (<div className='gal'>{images?.map((i,k)=><img key={k} src={i} className='gal-img'/>)}</div>)}