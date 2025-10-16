import { getAddresss,addOrder,getAddressById } from '@/config/api.js';
export const fToday=(value)=>{
	let day=new Date();
	let M=day.getMonth()+1+'月'
	let D=day.getDate()+'日'
	let Dd=day.getDate()+1+'日'
	
	let n = value.includes(M+D);
	let nd = value.includes(M+Dd);
	if(n){
		 value=value.replace(M+D,"今天")
	}
	if(nd){
		value= value.replace(M+Dd,"明天")
	}
	return value
	}
export const fUserAddressName=(id)=>{
	getAddressById({id:id}).then(res=>{
		console.log("userAddressName",res.data)
		if(res.code==200){
			console.log(res.data.city)
			//return res.data.city+'-'+res.data.district+'-'+res.data.address
			return res.data.city
		}
	})
}

export const fProductName=(id)=>{
	return "value_"+id
	console.log(id)
}

export const showStar=(value,start,end)=>{
	
	if(value){
		if(end<0){
			return value.slice(0,-4)+"****";
		}else{
			const valueArray=value.split("");
			for(let i=start;i<valueArray.length-end;i++){
				valueArray[i]="*"
			}
			return valueArray.join("")
		}
			
		}
}


// export const fCartPrice=()=>{
	
// }
	