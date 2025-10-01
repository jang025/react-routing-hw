import { Link } from "react-router";

const MailboxList = (props) => {
  console.log(props.mailboxes);
  return (
    <>
      <h2>Mailbox</h2>
      <ul>
        {props.mailboxes.map((mailbox) => (
          <li key={mailbox._id}>
            <Link to={`/mailboxes/${mailbox._id}`}>{mailbox.boxOwner}</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default MailboxList;
