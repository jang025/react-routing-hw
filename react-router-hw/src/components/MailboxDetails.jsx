import { useParams } from "react-router";

const MailboxDetails = (props) => {
  const { mailboxId } = useParams();
  const selectedBox = props.mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  );

  return (
    <>
      <h1>Box</h1>
      <h2>{selectedBox._id}</h2>
      <p>{selectedBox.boxSize}</p>
      <p>{selectedBox.boxOwner}</p>
    </>
  );
};

export default MailboxDetails;
