// Each sheet registers its original WebP data URL. Classic scripts also work over file://.
const poseSources=[]
const poseRequests=new Map()

function loadPose(id){
  if(!poseRequests.has(id)){
    const request=new Promise((resolve,reject)=>{
      const script=document.createElement('script')
      script.src='assets/poses/'+id+'.js'
      script.onload=()=>resolve(poseSources[id])
      script.onerror=()=>{
        poseRequests.delete(id)
        script.remove()
        reject(new Error('Pose sheet '+id))
      }
      document.head.append(script)
    })
    poseRequests.set(id,request)
  }
  return poseRequests.get(id)
}
