
function AlertButton({ message, children }) {
  return <button onClick={() => alert(message)}>{children}</button>;
}
function ManageButton({props1,children}){
    return <button onClick={() => alert(props1)}>{children}</button>
}
export default function ReactEventHendleDocsRead() {
  return (
    <div>
      <AlertButton  message="Playing!"> সিনেমা প্লে করুন</AlertButton>
      <br />
      <AlertButton message="Uploading!">ইমেজ আপলোড করুন</AlertButton> 
      <br />
      <AlertButton message="Test">go</AlertButton>
      <br />
      <ManageButton props1="hike">hike</ManageButton>
    
    </div>
  );
}