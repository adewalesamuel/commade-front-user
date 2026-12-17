import type { HTMLElementProps } from '../types'

export function SuccessMessages(props: HTMLElementProps) {
    return (
        <div  className='error-message' style={props.style}>
            <div className={props.className ?? ''}>
                {props.children instanceof Array ? 
                    props.children.map((item, index) => {
                        return (
                            <div key={index} className='alert alert-success my-1'>
                                {item}
                            </div>
                        )
                    }) : 
                    <>
                        {props.children && 
                            <div className='alert alert-success'>
                                {props.children}
                            </div>
                        }
                    </>
                }
            </div>
        </div>
    )
    
}